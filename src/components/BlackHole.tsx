import { useEffect, useRef, type RefObject } from 'react'
import { onFrame } from '../lib/ticker'
import { introValue } from '../lib/intro'

// Cosmic Hero Stage inspired by the TEDx "Przekraczając próg" key visual:
//  - Diluted crimson / burgundy-rose starry sky ("rozwodniony czerwony")
//  - Truly moving 3D stars flying continuously through 3D depth + orbital drift
//  - Subtle architectural neon-X light beams & glowing crimson horizon aura
//  - Multi-layer 3D extruded vector LED "TEDx / Brama Targowa" sign

interface Star3D {
  x: number
  y: number
  z: number
  sz: number
  tw: number
  sp: number
  tint: number // 0 = warm white, 1 = rose-pink, 2 = coral-red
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

    let W = 0, H = 0, dpr = 1

    let seed = 20260612
    const rnd = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0
      return seed / 4294967296
    }

    // 380 moving 3D stars flying through space
    const N_STARS = 380
    const stars: Star3D[] = []
    for (let i = 0; i < N_STARS; i++) {
      stars.push({
        x: (rnd() - 0.5) * 2.6,
        y: (rnd() - 0.5) * 2.0,
        z: 0.12 + rnd() * 1.88,
        sz: 0.65 + Math.pow(rnd(), 2.0) * 1.9,
        tw: rnd() * Math.PI * 2,
        sp: 1.2 + rnd() * 3.0,
        tint: rnd() < 0.45 ? 0 : rnd() < 0.72 ? 1 : 2,
      })
    }

    // 44 drifting glowing crimson/rose bokeh motes
    const motes: Mote[] = []
    for (let i = 0; i < 44; i++) {
      motes.push({
        x: rnd(),
        y: rnd(),
        r: 4 + Math.pow(rnd(), 1.5) * 18,
        z: 0.4 + rnd() * 1.2,
        vx: (rnd() - 0.5) * 0.018,
        vy: -(0.008 + rnd() * 0.018),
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
      const dt = Math.min(0.08, Math.max(0.001, (now - last) / 1000))
      last = now
      t += dt // Always animate stars smoothly even if Windows reduced-motion is set

      const targetX = m.inside ? m.tx : Math.sin(t * 0.42) * 0.25
      const targetY = m.inside ? m.ty : Math.cos(t * 0.31) * 0.18
      m.x += (targetX - m.x) * 0.065
      m.y += (targetY - m.y) * 0.065

      const it = introValue(now)
      const dive = Math.min(1, Math.max(0, diveRef?.current ?? 0))

      // 3D LED "TEDx / Brama Targowa" sign transform
      const baseLiftY = W < 760 ? -18 : -13
      const liftY = baseLiftY * (1 - it)
      const scale = (1 - it * 0.42) * (1 + dive * 0.28)
      const rotY = m.x * 12 * (1 - it * 0.5)
      const rotX = -m.y * 8.5 * (1 - it * 0.5)
      const shiftX = -m.x * 16
      const shiftY = -m.y * 11
      sign.style.transform =
        `translate(-50%, calc(-50% + ${liftY.toFixed(2)}vh)) ` +
        `translate3d(${shiftX.toFixed(1)}px, ${shiftY.toFixed(1)}px, 0) ` +
        `perspective(950px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) ` +
        `scale(${scale.toFixed(4)})`

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      // 1. Diluted crimson / wine-rose starry sky base gradient ("rozwodniony czerwony")
      const skyGrad = ctx.createLinearGradient(0, 0, 0, H)
      skyGrad.addColorStop(0, '#1a060a')
      skyGrad.addColorStop(0.42, '#2d0b13')
      skyGrad.addColorStop(0.78, '#47121e')
      skyGrad.addColorStop(1, '#24090f')
      ctx.fillStyle = skyGrad
      ctx.fillRect(0, 0, W, H)

      // 2. Soft breathing rose-crimson horizon & centre wash (like the poster's red moon haze)
      const cx = W * 0.5 + shiftX * 0.7
      const cy = H * (0.5 + liftY / 100) + shiftY * 0.7
      const auraR = Math.max(W, H) * 0.62
      const breathe = 0.94 + 0.06 * Math.sin(t * 0.7)
      const aura = ctx.createRadialGradient(cx, cy + H * 0.06, 10, cx, cy + H * 0.06, auraR * breathe)
      aura.addColorStop(0, 'rgba(228, 68, 82, 0.34)')
      aura.addColorStop(0.32, 'rgba(175, 36, 52, 0.22)')
      aura.addColorStop(0.65, 'rgba(92, 18, 30, 0.12)')
      aura.addColorStop(1, 'rgba(26, 6, 10, 0)')
      ctx.fillStyle = aura
      ctx.fillRect(0, 0, W, H)

      // Second drifting blush cloud for organic cosmic depth
      const cloudX = W * (0.5 + 0.16 * Math.sin(t * 0.22))
      const cloudY = H * (0.36 + 0.08 * Math.cos(t * 0.18))
      const cloud = ctx.createRadialGradient(cloudX, cloudY, 5, cloudX, cloudY, Math.min(W, H) * 0.5)
      cloud.addColorStop(0, 'rgba(255, 110, 122, 0.14)')
      cloud.addColorStop(0.5, 'rgba(190, 42, 58, 0.07)')
      cloud.addColorStop(1, 'rgba(26, 6, 10, 0)')
      ctx.fillStyle = cloud
      ctx.fillRect(0, 0, W, H)

      // 3. Subtle poster-inspired diagonal neon-X light beams in the background sky
      ctx.save()
      ctx.globalCompositeOperation = 'lighter'
      const beamAlpha = 0.08 + 0.025 * Math.sin(t * 0.9)
      const drawBeam = (x1: number, y1: number, x2: number, y2: number, w: number, al: number) => {
        ctx.strokeStyle = `rgba(255, 92, 106, ${al.toFixed(3)})`
        ctx.lineWidth = w
        ctx.beginPath()
        ctx.moveTo(x1, y1)
        ctx.lineTo(x2, y2)
        ctx.stroke()
      }
      const bx = cx, by = cy + H * 0.04
      const span = Math.max(W, H) * 0.9
      for (const offset of [-16, 16]) {
        drawBeam(bx - span + offset, by - span * 0.78, bx + span + offset, by + span * 0.78, 6, beamAlpha * 0.35)
        drawBeam(bx - span + offset, by - span * 0.78, bx + span + offset, by + span * 0.78, 1.3, beamAlpha)
        drawBeam(bx + span + offset, by - span * 0.78, bx - span + offset, by + span * 0.78, 6, beamAlpha * 0.35)
        drawBeam(bx + span + offset, by - span * 0.78, bx - span + offset, by + span * 0.78, 1.3, beamAlpha)
      }
      ctx.restore()

      // Cursor warm lens glow
      if (m.inside) {
        const mx = (m.x * 0.5 + 0.5) * W
        const my = (m.y * 0.5 + 0.5) * H
        const cg = ctx.createRadialGradient(mx, my, 2, mx, my, 250)
        cg.addColorStop(0, 'rgba(255, 130, 140, 0.16)')
        cg.addColorStop(1, 'rgba(255, 130, 140, 0)')
        ctx.fillStyle = cg
        ctx.fillRect(0, 0, W, H)
      }

      // 4. Moving 3D Starfield: stars fly smoothly toward the viewer + gentle cosmic rotation
      const speedZ = 0.16 + dive * 0.35
      const cosR = Math.cos(dt * 0.035)
      const sinR = Math.sin(dt * 0.035)
      const halfW = W * 0.5
      const halfH = H * 0.5
      const focal = Math.max(W, H) * 0.62

      for (let i = 0; i < N_STARS; i++) {
        const s = stars[i]
        // Advance star toward camera in 3D space + slow celestial rotation
        s.z -= speedZ * dt
        const rx = s.x * cosR - s.y * sinR
        const ry = s.x * sinR + s.y * cosR
        s.x = rx
        s.y = ry

        if (s.z <= 0.08) {
          s.z = 1.95
          s.x = (rnd() - 0.5) * 2.6
          s.y = (rnd() - 0.5) * 2.0
        }

        const invZ = 1 / s.z
        const sx = halfW + (s.x - m.x * 0.09) * focal * invZ
        const sy = halfH + (s.y - m.y * 0.07) * focal * invZ

        if (sx < -20 || sx > W + 20 || sy < -20 || sy > H + 20) continue

        const depthFade = Math.min(1, (2.0 - s.z) * 0.85) * Math.min(1, (s.z - 0.08) * 4.0)
        const tw = 0.6 + 0.4 * Math.sin(t * s.sp + s.tw)
        const alpha = Math.max(0, Math.min(1, depthFade * (0.35 + 0.65 * tw)))
        const radius = Math.min(3.4, s.sz * (0.55 + 0.55 * invZ))

        // Subtle motion streak on closer, faster stars
        if (s.z < 0.65) {
          const prevInvZ = 1 / (s.z + speedZ * 0.045)
          const px = halfW + (s.x - m.x * 0.09) * focal * prevInvZ
          const py = halfH + (s.y - m.y * 0.07) * focal * prevInvZ
          ctx.strokeStyle = `rgba(255, 195, 200, ${(alpha * 0.42).toFixed(3)})`
          ctx.lineWidth = Math.max(0.6, radius * 0.65)
          ctx.beginPath()
          ctx.moveTo(px, py)
          ctx.lineTo(sx, sy)
          ctx.stroke()
        }

        if (s.tint === 0) ctx.fillStyle = `rgba(255, 242, 240, ${alpha.toFixed(3)})`
        else if (s.tint === 1) ctx.fillStyle = `rgba(255, 176, 184, ${alpha.toFixed(3)})`
        else ctx.fillStyle = `rgba(255, 108, 118, ${alpha.toFixed(3)})`

        ctx.beginPath()
        ctx.arc(sx, sy, radius, 0, Math.PI * 2)
        ctx.fill()
      }

      // 5. Drifting luminous rose/crimson bokeh dust particles
      for (let i = 0; i < motes.length; i++) {
        const q = motes[i]
        q.x += q.vx * dt
        q.y += q.vy * dt
        if (q.x < -0.06) q.x += 1.12
        if (q.x > 1.06) q.x -= 1.12
        if (q.y < -0.06) q.y += 1.12

        let qx = q.x * W - m.x * 46 * q.z
        let qy = q.y * H - m.y * 30 * q.z
        if (qx < -40) qx += W + 80
        if (qx > W + 40) qx -= W + 80

        const pulse = 0.5 + 0.5 * Math.sin(t * 1.4 + q.ph)
        const mg = ctx.createRadialGradient(qx, qy, 0, qx, qy, q.r)
        mg.addColorStop(0, `rgba(255, 195, 200, ${(0.22 + pulse * 0.18).toFixed(3)})`)
        mg.addColorStop(0.45, `rgba(235, 74, 90, ${(0.09 + pulse * 0.08).toFixed(3)})`)
        mg.addColorStop(1, 'rgba(235, 74, 90, 0)')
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
