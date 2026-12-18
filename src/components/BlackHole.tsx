import { useEffect, useRef, type RefObject } from 'react'
import { onFrame } from '../lib/ticker'
import { createQuad, adaptiveScale } from '../lib/gl'
import { reducedMotion } from '../lib/hooks'
import { CAPTURE } from '../lib/env'
import { introValue } from '../lib/intro'

// Volumetric 3D LED sign "TEDx / Brama Targowa" in one WebGL2 fragment shader.
//  - An off-screen high-res canvas renders the exact two-line TEDx lockup:
//      R = "TEDx" (TEDx Red LED with hot core)
//      G = "Brama Targowa" (warm-white LED)
//      B = multi-radius optical glow field (for volumetric halo & star lensing)
//      A = razor-sharp glyph edge mask
//  - Raycasts through a 14-slice 3D extruded LED/glass slab in space, reactive
//    to cursor parallax (`uPar`) and cursor thermal lens (`uMouse`)
//  - Preloader (`uIntro` 1 -> 0): starts compact & centred, then glides into
//    the upper hero space clear of "PRZEKRACZAJĄC PRÓG" below
//  - Scroll dive (`uDive` 0 -> 1): camera flies straight into the red "TEDx"
//    glow until TEDx Red (#e3432f) floods the screen into `#why`

const FRAG = /* glsl */ `#version 300 es
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes, uMouse, uPar;
uniform float uTime, uPhase, uDive, uEnergy, uLift, uZoom, uIntro;
out vec4 o;

const vec3 ACCENT = vec3(0.890, 0.263, 0.184);
const vec2 SIGN_SIZE = vec2(4.5, 2.25); // 2:1 world slab matching 1024x512 texture

float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float h31(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x), f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p = p * 2.07 + 3.1; a *= 0.5; } return s; }
float n2(vec2 x) { vec2 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm2(vec2 p) { float a = 0.5, s = 0.0; for (int i = 0; i < 3; i++) { s += a * n2(p); p = p * 2.1 + 5.3; a *= 0.5; } return s; }

vec3 hot(float x) {
  x = max(x, 0.0);
  vec3 c0 = vec3(0.22, 0.012, 0.006), c1 = ACCENT, c2 = vec3(1.0, 0.58, 0.44), c3 = vec3(1.0, 0.96, 0.93);
  if (x < 0.35) return mix(c0, c1, x / 0.35);
  if (x < 0.78) return mix(c1, c2, (x - 0.35) / 0.43);
  return mix(c2, c3, min(1.0, (x - 0.78) / 0.5));
}

vec4 sampleSign(vec2 pxy) {
  vec2 tuv = pxy / SIGN_SIZE + 0.5;
  vec2 edge = smoothstep(0.0, 0.04, tuv) * smoothstep(0.0, 0.04, 1.0 - tuv);
  return textureLod(uTex, clamp(tuv, 0.001, 0.999), 0.0) * (edge.x * edge.y);
}

vec3 stars(vec3 d) {
  vec2 sp = vec2(atan(d.z, d.x), asin(clamp(d.y, -1.0, 1.0)));
  vec3 c = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    float sc = i == 0 ? 160.0 : 410.0;
    vec2 g = sp * sc, id = floor(g), f = fract(g) - 0.5;
    float r = h21(id + float(i) * 31.7);
    if (r > 0.915) {
      vec2 off = (vec2(h21(id + 4.1), h21(id + 9.3)) - 0.5) * 0.5;
      float k = exp(-dot(f - off, f - off) * 82.0) * (r - 0.915) * 15.0;
      float tw = 0.65 + 0.35 * sin(uTime * (1.0 + r * 3.0) + r * 40.0);
      c += mix(vec3(1.0, 0.58, 0.48), vec3(1.0, 0.96, 0.94), h21(id + 2.2)) * k * tw;
    }
  }
  return c;
}

vec3 ribbons(vec3 d) {
  vec2 s = vec2(atan(d.x, d.z), d.y);
  float w = fbm2(s * vec2(1.1, 1.6) + vec2(uTime * 0.012, -uTime * 0.008));
  float f = s.y * 1.9 - s.x * 0.85 + w * 1.7 + uTime * 0.01;
  vec3 c;
  for (int k = 0; k < 3; k++) {
    float ff = f + float(k - 1) * 0.006;
    c[k] = pow(0.5 + 0.5 * sin(ff * 7.5), 26.0);
  }
  float body = pow(0.5 + 0.5 * sin(f * 7.5 - 0.35), 5.0);
  float mask = smoothstep(0.25, 0.75, fbm2(s * 2.3 + 11.0 + uTime * 0.01));
  return (vec3(0.72, 0.36, 0.32) * body * 0.075 + vec3(c.r, c.g * 0.85, c.b * 0.95) * 0.07) * mask;
}

vec3 dust(vec2 uv) {
  vec3 c = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    float L = float(i);
    float sc = 7.0 + L * 6.0;
    vec2 q = uv * sc + uPar * (0.5 + L * 0.9) + vec2(uTime * 0.02 * (1.0 + L), -uTime * 0.012);
    vec2 id = floor(q), f = fract(q) - 0.5;
    float h = h21(id + L * 13.1);
    if (h > 0.93) {
      vec2 off = (vec2(h21(id + 1.7), h21(id + 5.3)) - 0.5) * 0.6;
      float size = 0.05 + 0.05 * (2.0 - L);
      float k = smoothstep(size, size * 0.15, length(f - off));
      c += mix(ACCENT, vec3(1.0, 0.9, 0.86), 0.65) * k * (h - 0.93) * 9.0 * (0.55 + 0.45 * sin(uTime * 1.3 + h * 60.0));
    }
  }
  return c * 0.3;
}

vec3 signSparks(vec2 uv, float glowMask, float heat) {
  vec3 c = vec3(0.0);
  if (glowMask < 0.02) return c;
  for (int i = 0; i < 2; i++) {
    float L = float(i);
    float sc = 22.0 + L * 16.0;
    vec2 q = uv * sc + vec2(sin(uTime * 0.3 + L) * 0.35, -uPhase * (0.5 + L * 0.3));
    vec2 id = floor(q), f = fract(q) - 0.5;
    float h = h21(id + L * 29.4);
    if (h > 0.96) {
      vec2 off = (vec2(h21(id + 3.1), h21(id + 7.7)) - 0.5) * 0.55;
      float flick = 0.5 + 0.5 * sin(uTime * (4.0 + h * 7.0) + h * 50.0);
      float k = exp(-dot(f - off, f - off) * 80.0) * flick;
      c += hot(0.75 + heat * 0.4) * k * (0.7 + heat * 2.4 + uEnergy * 1.2);
    }
  }
  return c * glowMask;
}

void main() {
  vec2 uv0 = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 uv = uv0;

  // gentle cursor micro-lens
  vec2 dm = uv - uMouse;
  float lm = length(dm);
  float heat = exp(-lm * lm * 22.0);
  uv -= dm * 0.024 * exp(-lm * lm * 75.0);
  uv *= mix(uZoom, 1.0, uDive) * mix(1.0, 1.95, uIntro);
  uv.y -= uLift * (1.0 - uDive) * (1.0 - uIntro);

  float e = uDive;

  // 3D camera orbit -> dives straight into the glowing red "x" of TEDx
  float idleYaw = sin(uTime * 0.36) * 0.075 * (1.0 - e);
  float idlePitch = cos(uTime * 0.28) * 0.045 * (1.0 - e);
  float yaw = uPar.x * 0.22 + idleYaw;
  float pitch = uPar.y * 0.14 + idlePitch;
  vec3 ro0 = 11.8 * vec3(sin(yaw) * cos(pitch), sin(pitch), -cos(yaw) * cos(pitch));

  vec3 diveTgt = vec3(0.46, 0.28, 0.0); // right on the glowing red "x" of TEDx
  float k = pow(e, 1.35);
  vec3 ro = mix(ro0, diveTgt + vec3(0.0, 0.0, -0.22), k);
  vec3 tgt = mix(vec3(0.0), diveTgt, smoothstep(0.0, 0.5, e));
  vec3 fw = normalize(tgt - ro);
  vec3 rt = normalize(cross(vec3(0.0, 1.0, 0.0), fw));
  vec3 up = cross(fw, rt);
  float roll = uPar.x * 0.025 * (1.0 - e) + e * 0.18;
  vec2 ruv = mat2(cos(roll), -sin(roll), sin(roll), cos(roll)) * uv;
  vec3 rd = normalize(fw * 1.66 + ruv.x * rt + ruv.y * up);

  vec3 col = vec3(0.0);
  float T = 1.0;
  float glowCenter = 0.0;
  vec2 planeHit = vec2(99.0);

  // March 14 slices through the 3D extruded LED slab z in [-0.15, +0.17]
  if (abs(rd.z) > 0.001) {
    float tMid = (0.0 - ro.z) / rd.z;
    if (tMid > 0.0) {
      planeHit = (ro + rd * tMid).xy;
      glowCenter = sampleSign(planeHit).b;
    }

    const int SLICES = 14;
    for (int i = 0; i < SLICES; i++) {
      float fi = float(i) / float(SLICES - 1); // 0 = front face, 1 = back face
      float zSlice = mix(-0.15, 0.17, fi);
      float ts = (zSlice - ro.z) / rd.z;
      if (ts > 0.04 && T >= 0.02) {
        vec3 p = ro + rd * ts;
        vec4 s = sampleSign(p.xy);
        if (s.b + s.a > 0.002) {
          // Subtle LED diode micro-matrix visible on the front face
          float matrix = 0.90 + 0.10 * sin(p.x * 115.0) * sin(p.y * 115.0);
          float gas = 0.65 + 0.35 * fbm(vec3(p.xy * 1.8, uPhase * 0.35 + fi * 1.4));
          float frontWeight = exp(-fi * 3.4);
          float sideBevel = smoothstep(0.0, 0.25, fi) * (1.0 - fi * 0.65);

          // TEDx row (s.r): vivid TEDx Red LED + subtle hot inner filament
          float redSharp = s.a * smoothstep(0.16, 0.62, s.r);
          float redCore = smoothstep(0.66, 0.98, s.r) * s.a;
          vec3 redLed = (ACCENT * (1.05 + 0.35 * gas) * redSharp
                       + hot(0.84 + heat * 0.3) * redCore * 0.62) * frontWeight * matrix;
          vec3 redSide = hot(0.30 + heat * 0.2) * s.r * sideBevel * 0.22;

          // Brama Targowa row (s.g): crisp warm-white LED
          float whiteSharp = s.a * smoothstep(0.16, 0.62, s.g);
          vec3 whiteColor = vec3(0.99, 0.92, 0.89);
          vec3 whiteLed = whiteColor * whiteSharp * frontWeight * matrix * (0.96 + heat * 0.25);
          vec3 whiteSide = mix(ACCENT, whiteColor, 0.55) * s.g * sideBevel * 0.14;

          // Volumetric FBM aura clinging to the 3D letters
          vec3 aura = ACCENT * s.b * gas * (0.055 + uEnergy * 0.04 + heat * 0.07 + e * 0.16);

          float boost = 1.0 + uEnergy * 0.35 + heat * 0.65 + e * 1.3;
          col += T * ((redLed + redSide + whiteLed + whiteSide) * boost + aura);

          // Solid housing occlusion so front letters cleanly block stars & back bevel
          float solid = s.a * (0.34 * frontWeight + 0.12);
          T *= clamp(1.0 - solid, 0.0, 1.0);
        }
      }
    }
  }

  // Subtle optical lensing of background stars & ribbons around the LED glow field
  vec3 bgDir = rd;
  if (glowCenter > 0.01) {
    float gx = sampleSign(planeHit + vec2(0.06, 0.0)).b - sampleSign(planeHit - vec2(0.06, 0.0)).b;
    float gy = sampleSign(planeHit + vec2(0.0, 0.06)).b - sampleSign(planeHit - vec2(0.0, 0.06)).b;
    bgDir = normalize(rd - vec3(gx, gy, 0.0) * 0.22 * (1.0 + heat * 0.5));
  }
  col += T * (stars(bgDir) + ribbons(bgDir)) * (1.0 - e * 0.7);

  // Controlled soft red optical bloom around the sign
  col += ACCENT * pow(glowCenter, 1.35) * (0.18 + uEnergy * 0.14 + heat * 0.20);

  // Subtle sparks & foreground parallax dust
  col += signSparks(uv, glowCenter, heat) * (1.0 - e * 0.6);
  col += dust(uv0) * (1.0 - e);

  // Filmic tone curve (ACES fit)
  col *= 1.0 + uEnergy * 0.22;
  col = clamp((col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);

  // Dive flood: flying into TEDx fills the screen with solid TEDx accent red (#e3432f)
  float fl = smoothstep(0.58, 0.88, e);
  vec3 floodCol = mix(vec3(1.0, 0.76, 0.68), ACCENT, smoothstep(0.66, 0.95, e));
  col = mix(col, max(col, floodCol), fl);
  col = mix(col, floodCol, smoothstep(0.75, 0.95, e));

  vec2 q2 = gl_FragCoord.xy / uRes - 0.5;
  col *= 1.0 - dot(q2, q2) * 0.5 * (1.0 - e);
  col += (h21(gl_FragCoord.xy + fract(uTime) * 91.0) - 0.5) * 0.012;
  o = vec4(max(col, vec3(0.0)) + vec3(0.01, 0.005, 0.005) * (1.0 - e), 1.0);
}
`

// Builds the 1024x512 RGBA texture for the 3D LED "TEDx / Brama Targowa" sign
function uploadSignTexture(gl: WebGL2RenderingContext, tex: WebGLTexture) {
  const W = 1024, H = 512
  const mk = () => {
    const c = document.createElement('canvas')
    c.width = W; c.height = H
    return [c, c.getContext('2d')!] as const
  }

  const [cRedSharp, rSharp] = mk()
  const [cWhiteSharp, wSharp] = mk()
  const [, rSoft] = mk()
  const [, wSoft] = mk()
  const [, gCtx] = mk()

  const fontStack = '"Inter Variable", Inter, "Arial Black", Arial, sans-serif'

  // Draw official two-line TEDx lockup centred cleanly in the 1024x512 slab.
  // Top row uses exact vector paths for T, E, D, and x so it never depends on
  // network font timing on GitHub Pages.
  rSharp.fillStyle = '#fff'
  rSharp.save()
  const sc = 1.24
  rSharp.translate((W - 361 * sc) * 0.5, 110)
  rSharp.scale(sc, sc)
  rSharp.fill(new Path2D('M0 0H91V24H62V104H30V24H0V0Z'))
  rSharp.fill(new Path2D('M97 0H185V23H129V40H180V62H129V81H186V104H97V0Z'))
  rSharp.fill(new Path2D('M191 0H239C274 0 292 20 292 52C292 84 274 104 239 104H191V0ZM223 23V81H236C253 81 260 70 260 52C260 34 253 23 236 23H223Z'), 'evenodd')
  rSharp.fill(new Path2D('M299 0H321L329 15.5L337 0H359L340 31L361 63H339L329 46L319 63H297L318 31L299 0Z'))
  rSharp.restore()

  // Bottom row: "Brama Targowa"
  wSharp.fillStyle = '#fff'
  wSharp.textBaseline = 'alphabetic'
  wSharp.textAlign = 'center'
  wSharp.font = `600 84px ${fontStack}`
  wSharp.fillText('Brama Targowa', W * 0.5, 352)

  // Softened tube profile for inner filament gradient (R and G channels)
  rSoft.filter = 'blur(5px)'
  rSoft.drawImage(cRedSharp, 0, 0)
  rSoft.filter = 'none'
  rSoft.globalAlpha = 0.65
  rSoft.drawImage(cRedSharp, 0, 0)

  wSoft.filter = 'blur(3.5px)'
  wSoft.drawImage(cWhiteSharp, 0, 0)
  wSoft.filter = 'none'
  wSoft.globalAlpha = 0.7
  wSoft.drawImage(cWhiteSharp, 0, 0)

  // Multi-radius optical glow field (B channel)
  gCtx.filter = 'blur(16px)'
  gCtx.globalAlpha = 0.85
  gCtx.drawImage(cRedSharp, 0, 0)
  gCtx.globalAlpha = 0.45
  gCtx.drawImage(cWhiteSharp, 0, 0)

  gCtx.filter = 'blur(44px)'
  gCtx.globalAlpha = 0.75
  gCtx.drawImage(cRedSharp, 0, 0)
  gCtx.globalAlpha = 0.35
  gCtx.drawImage(cWhiteSharp, 0, 0)

  const dRS = rSharp.getImageData(0, 0, W, H).data
  const dWS = wSharp.getImageData(0, 0, W, H).data
  const dR = rSoft.getImageData(0, 0, W, H).data
  const dW = wSoft.getImageData(0, 0, W, H).data
  const dG = gCtx.getImageData(0, 0, W, H).data

  const out = new Uint8Array(W * H * 4)
  for (let y = 0; y < H; y++) {
    const srcRow = (H - 1 - y) * W
    const dstRow = y * W
    for (let x = 0; x < W; x++) {
      const si = (srcRow + x) * 4 + 3 // alpha channel of each 2D canvas
      const di = (dstRow + x) * 4
      out[di] = dR[si]
      out[di + 1] = dW[si]
      out[di + 2] = dG[si]
      out[di + 3] = Math.min(255, dRS[si] + dWS[si])
    }
  }

  gl.activeTexture(gl.TEXTURE0)
  gl.bindTexture(gl.TEXTURE_2D, tex)
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false)
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, out)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE)
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE)
  const uTexLoc = gl.getUniformLocation(gl.getParameter(gl.CURRENT_PROGRAM) as WebGLProgram, 'uTex')
  if (uTexLoc !== null) gl.uniform1i(uTexLoc, 0)
}

export default function BlackHole({ diveRef }: { diveRef?: RefObject<number> }) {
  const host = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const el = host.current!, canvas = cv.current!
    const quad = createQuad(canvas, FRAG, ['uRes', 'uMouse', 'uPar', 'uTime', 'uPhase', 'uDive', 'uEnergy', 'uLift', 'uZoom', 'uIntro'])
    if (!quad) { el.classList.add('bh--static'); return }

    const { gl } = quad
    const tex = gl.createTexture()!
    let alive = true
    uploadSignTexture(gl, tex)
    if (document.fonts) {
      document.fonts.ready.then(() => { if (alive) uploadSignTexture(gl, tex) })
    }

    const still = reducedMotion()
    const small = window.innerWidth < 760
    const sc = adaptiveScale({ base: small ? 0.8 : 1, min: 0.55, max: 1, budget: small ? 1e6 : 2.4e6 })
    let W = 0, H = 0
    const resize = () => {
      W = el.clientWidth; H = el.clientHeight
      const [w, h] = sc.size(W, H, Math.min(2, window.devicePixelRatio || 1))
      quad.resize(w, h)
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(el)

    const asp = () => (el.clientWidth || W) / Math.max(1, el.clientHeight || H)
    const zoom = () => Math.max(1, 1.05 / asp())
    const lift = () => (asp() < 0.8 ? 0.23 : 0.17)
    const m = { x: 9, y: 9, tx: 9, ty: 9, px: 0, py: 0, inside: false }
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      m.tx = (e.clientX - b.left - b.width / 2) / b.height
      m.ty = (b.height / 2 - (e.clientY - b.top)) / b.height
      if (!m.inside) { m.x = m.tx; m.y = m.ty }
      m.inside = true
    }
    const leave = () => { m.inside = false }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)

    let last = performance.now(), phase = 0, energy = 0, t = 0
    const off = onFrame((now) => {
      if (el.getBoundingClientRect().bottom < 0) { last = now; return }
      const dtMs = Math.min(100, now - last); last = now
      const dt = dtMs / 1000
      if (!CAPTURE && sc.tick(dtMs)) resize()
      m.x += (m.tx - m.x) * 0.08; m.y += (m.ty - m.y) * 0.08
      m.px += ((m.inside ? m.tx : 0) - m.px) * 0.04; m.py += ((m.inside ? m.ty : 0) - m.py) * 0.04

      const d = Math.min(1, (diveRef?.current ?? 0) / 0.92)
      const e = d * d * (3 - 2 * d)
      const it = introValue(now)
      const dist = Math.hypot(m.x, m.y - lift() / zoom())
      const target = m.inside && e < 0.05 && it < 0.05 ? Math.max(0, Math.min(1, (0.55 - dist) / 0.45)) ** 1.4 : 0
      energy += (target + e * 0.6 - energy) * 0.045
      phase += dt * (still ? 0.08 : 0.4 + energy * 0.8 + e * 2.2)
      t += dt

      gl.activeTexture(gl.TEXTURE0)
      gl.bindTexture(gl.TEXTURE_2D, tex)
      quad.draw({
        uRes: [canvas.width, canvas.height], uMouse: m.inside ? [m.x, m.y] : [9, 9], uPar: [m.px * 2, m.py * 2],
        uTime: t, uPhase: phase, uDive: e, uEnergy: energy, uLift: lift(), uZoom: zoom(), uIntro: it,
      })
    })
    return () => {
      alive = false
      off()
      ro.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
      gl.deleteTexture(tex)
      quad.dispose()
    }
  }, [])

  return (
    <div className="bh" ref={host} aria-hidden>
      <canvas ref={cv} />
      <div className="bh__fallback">
        <span className="bh__fb-ted">TED<sup>x</sup></span>
        <span className="bh__fb-sub">Brama Targowa</span>
      </div>
    </div>
  )
}
