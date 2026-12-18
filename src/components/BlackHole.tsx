import { useEffect, useRef, type RefObject } from 'react'
import { onFrame } from '../lib/ticker'
import { reducedMotion } from '../lib/hooks'
import { introValue } from '../lib/intro'

// Fail-proof Cosmic Space + 3D Volumetric LED "TEDx / Brama Targowa" Hero stage.
// Uses a 2D Canvas starfield/nebula/bokeh-dust engine + multi-layer CSS 3D
// extruded vector LED sign so it renders 100% identically on file://, localhost,
// and GitHub Pages regardless of browser WebGL context limits or GPU drivers.

interface Star {
  x: number
  y: number
  r: number
  z: number
  tw: number
  sp: number
  warm: boolean
}

interface Mote {
  x: number
  y: number
  r: number
  z: number
  vx: number
  vy: number
  ph: number
}

export default function BlackHole({ diveRef }: { diveRef?: RefObject<number> }) {
  const host = useRef<HTMLDivElement>(null)
  const cv = useRef<HTMLCanvasElement>(null)
  const signRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = host.current!
    const canvas = cv.current!
    const sign = signRef.current!
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const still = reducedMotion()
    let W = 0, H = 0, dpr = 1

    const stars: Star[] = []
    const motes: Mote[] = []

    // Deterministic seeded PRNG so local & GitHub Pages starfields match identically
    let seed = 20260612
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 4294967296
    }

    for (let i = 0; i < 320; i++) {
      stars.push({
        x: rnd(),
        y: rnd(),
        r: 0.45 + Math.pow(rnd(), 2.4) * 1.65,
        z: 0.25 + rnd() * 0.95,
        tw: rnd() * Math.PI * 2,
        sp: 0.7 + rnd() * 2.2,
        warm: rnd() < 0.36,
      })
    }

    for (let i = 0; i < 36; i++) {
      motes.push({
        x: rnd(),
        y: rnd(),
        r: 3 + Math.pow(rnd(), 1.6) * 12,
        z: 0.4 + rnd() * 1.2,
        vx: (rnd() - 0.5) * 0.004,
        vy: -(0.002 + rnd() * 0.006),
        ph: rnd() * Math.PI * 2,
      })
    }

    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      W = el.clientWidth || window.innerWidth
      H = el.clientHeight || window.innerHeight
      canvas.width = Math.max(2, Math.round(W * dpr))
      canvas.height = Math.max(2, Math.round(H * dpr))
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(el)

    const m = { x: 0, y: 0, tx: 0, ty: 0, inside: false }
    const move = (e: PointerEvent) => {
      const b = el.getBoundingClientRect()
      if (!b.width || !b.height) return
      m.tx = ((e.clientX - b.left) / b.width - 0.5) * 2
      m.ty = ((e.clientY - b.top) / b.height - 0.5) * 2
      if (!m.inside) { m.x = m.tx; m.y = m.ty }
      m.inside = true
    }
    const leave = () => { m.inside = false }
    window.addEventListener('pointermove', move)
    document.addEventListener('pointerleave', leave)

    let last = performance.now()
    let t = 0

    const off = onFrame((now) => {
      const rect = el.getBoundingClientRect()
      if (rect.bottom < -40) { last = now; return }
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      if (!still) t += dt

      const targetX = m.inside ? m.tx : Math.sin(t * 0.36) * 0.22
      const targetY = m.inside ? m.ty : Math.cos(t * 0.28) * 0.16
      m.x += (targetX - m.x) * 0.06
      m.y += (targetY - m.y) * 0.06

      const it = introValue(now) // 1 during loader -> 0 when ready
      const dive = Math.min(1, Math.max(0, diveRef?.current ?? 0))

      // Update 3D LED "TEDx / Brama Targowa" sign transform
      const baseLiftY = W < 760 ? -18 : -13 // % above center so it sits cleanly above PRZEKRACZAJĄC PRÓG
      const liftY = baseLiftY * (1 - it)
      const scale = (1 - it * 0.44) * (1 + dive * 0.28)
      const rotY = m.x * 11 * (1 - it * 0.5)
      const rotX = -m.y * 8 * (1 - it * 0.5)
      const shiftX = -m.x * 14
      const shiftY = -m.y * 10
      sign.style.transform =
        `translate(-50%, calc(-50% + ${liftY.toFixed(2)}vh)) ` +
        `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) ` +
        `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) ` +
        `scale(${scale.toFixed(4)})`

      // Render 2D Canvas Deep Space
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = '#050303'
      ctx.fillRect(0, 0, W, H)

      // Ambient cosmic red nebula behind the 3D sign
      const cx = W * 0.5 + shiftX * 0.6
      const cy = H * (0.5 + liftY / 100) + shiftY * 0.6
      const nebR = Math.min(W, H) * 0.48
      const neb = ctx.createRadialGradient(cx, cy, 4, cx, cy, nebR)
      neb.addColorStop(0, 'rgba(227, 67, 47, 0.20)')
      neb.addColorStop(0.38, 'rgba(180, 32, 18, 0.08)')
      neb.addColorStop(1, 'rgba(5, 3, 3, 0)')
      ctx.fillStyle = neb
      ctx.fillRect(0, 0, W, H)

      // Subtle cursor warmth in space
      if (m.inside) {
        const mx = (m.x * 0.5 + 0.5) * W
        const my = (m.y * 0.5 + 0.5) * H
        const cg = ctx.createRadialGradient(mx, my, 2, mx, my, 220)
        cg.addColorStop(0, 'rgba(255, 106, 82, 0.10)')
        cg.addColorStop(1, 'rgba(255, 106, 82, 0)')
        ctx.fillStyle = cg
        ctx.fillRect(0, 0, W, H)
      }

      // Twinkling stars with 3D parallax
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        let sx = (s.x * W - m.x * 24 * s.z) % W
        let sy = (s.y * H - m.y * 16 * s.z) % H
        if (sx < 0) sx += W
        if (sy < 0) sy += H
        const tw = 0.55 + 0.45 * Math.sin(t * s.sp + s.tw)
        const alpha = (0.28 + 0.68 * tw) * Math.min(1, s.z)
        ctx.fillStyle = s.warm
          ? `rgba(255, 156, 136, ${alpha.toFixed(3)})`
          : `rgba(250, 238, 234, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(sx, sy, s.r, 0, Math.PI * 2)
        ctx.fill()
      }

      // Soft floating bokeh dust motes
      for (let i = 0; i < motes.length; i++) {
        const q = motes[i]
        if (!still) {
          q.x += q.vx * dt
          q.y += q.vy * dt
          if (q.x < -0.05) q.x += 1.1
          if (q.x > 1.05) q.x -= 1.1
          if (q.y < -0.05) q.y += 1.1
        }
        const qx = q.x * W - m.x * 42 * q.z
        const qy = q.y * H - m.y * 28 * q.z
        const pulse = 0.5 + 0.5 * Math.sin(t * 1.1 + q.ph)
        const mg = ctx.createRadialGradient(qx, qy, 0, qx, qy, q.r)
        mg.addColorStop(0, `rgba(255, 170, 150, ${(0.18 + pulse * 0.16).toFixed(3)})`)
        mg.addColorStop(0.45, `rgba(227, 67, 47, ${(0.07 + pulse * 0.06).toFixed(3)})`)
        mg.addColorStop(1, 'rgba(227, 67, 47, 0)')
        ctx.fillStyle = mg
        ctx.beginPath()
        ctx.arc(qx, qy, q.r, 0, Math.PI * 2)
        ctx.fill()
      }
    })

    return () => {
      off()
      ro.disconnect()
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', leave)
    }
  }, [])

  // Official TEDx vector paths rendered with 3D depth layers + hot neon LED bloom
  const tedxSvg = (cls: string) => (
    <svg className={cls} viewBox="0 0 361 104" aria-hidden>
      <path d="M0 0H91V24H62V104H30V24H0V0Z" />
      <path d="M97 0H185V23H129V40H180V62H129V81H186V104H97V0Z" />
      <path fillRule="evenodd" clipRule="evenodd" d="M191 0H239C274 0 292 20 292 52C292 84 274 104 239 104H191V0ZM223 23V81H236C253 81 260 70 260 52C260 34 253 23 236 23H223Z" />
      <path d="M299 0H321L329 15.5L337 0H359L340 31L361 63H339L329 46L319 63H297L318 31L299 0Z" />
    </svg>
  )

  return (
    <div className="bh" ref={host} aria-hidden>
      <canvas ref={cv} />
      <div className="led3d" ref={signRef}>
        <div className="led3d__ted-wrap">
          {tedxSvg('led3d__ted led3d__ted--back2')}
          {tedxSvg('led3d__ted led3d__ted--back1')}
          {tedxSvg('led3d__ted led3d__ted--glow')}
          {tedxSvg('led3d__ted led3d__ted--core')}
        </div>
        <div className="led3d__sub-wrap">
          <span className="led3d__sub led3d__sub--back" aria-hidden>Brama Targowa</span>
          <span className="led3d__sub led3d__sub--front">Brama Targowa</span>
        </div>
      </div>
    </div>
  )
}
