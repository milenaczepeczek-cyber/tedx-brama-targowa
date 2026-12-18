import { useEffect, useRef } from 'react'
import { onFrame } from '../lib/ticker'
import { reducedMotion } from '../lib/hooks'

// Interactive 3D orbital TEDx globe + sculptural 3D "X" rendered on HTML5 Canvas.
// Drag or hover to spin in 3D; highlights Elbląg (54.15°N, 19.40°E) joining the global TEDx network.
export default function Sculpture3DX() {
  const cvRef = useRef<HTMLCanvasElement>(null)
  const wrapRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = cvRef.current!
    const wrap = wrapRef.current!
    const ctx = canvas.getContext('2d')!
    const still = reducedMotion()

    // Generate Fibonacci sphere points + 3D extruded X vertices
    const N = 190
    const pts: { x: number; y: number; z: number; hot: boolean }[] = []
    const golden = Math.PI * (3 - Math.sqrt(5))
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2
      const r = Math.sqrt(1 - y * y)
      const th = golden * i
      pts.push({
        x: Math.cos(th) * r,
        y,
        z: Math.sin(th) * r,
        hot: i % 11 === 0,
      })
    }

    // 3D sculptural X segments inside the sphere
    const xEdges: [readonly [number, number, number], readonly [number, number, number]][] = []
    const armA = 0.42
    for (const z of [-0.1, 0.1]) {
      xEdges.push(
        [[-armA, -armA * 1.15, z], [armA, armA * 1.15, z]],
        [[-armA, armA * 1.15, z], [armA, -armA * 1.15, z]],
      )
    }
    const corners: (readonly [number, number, number])[] = [
      [-armA, -armA * 1.15, -0.1],
      [armA, armA * 1.15, -0.1],
      [-armA, armA * 1.15, -0.1],
      [armA, -armA * 1.15, -0.1],
    ]
    for (const [cx, cy] of corners) {
      xEdges.push([[cx, cy, -0.1], [cx, cy, 0.1]])
    }

    let W = 0, H = 0, dpr = 1
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1)
      W = wrap.clientWidth
      H = wrap.clientHeight
      canvas.width = Math.max(2, Math.round(W * dpr))
      canvas.height = Math.max(2, Math.round(H * dpr))
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(wrap)

    let rotY = -0.35
    let rotX = 0.28
    let velY = 0.0045
    let velX = 0
    let dragging = false
    let lx = 0, ly = 0

    const down = (e: PointerEvent) => {
      dragging = true
      lx = e.clientX; ly = e.clientY
      wrap.setPointerCapture(e.pointerId)
    }
    const move = (e: PointerEvent) => {
      if (!dragging) {
        const b = wrap.getBoundingClientRect()
        const nx = (e.clientX - b.left) / b.width - 0.5
        const ny = (e.clientY - b.top) / b.height - 0.5
        velX += (ny * 0.35 - rotX) * 0.002
        velY += nx * 0.0008
        return
      }
      const dx = e.clientX - lx
      const dy = e.clientY - ly
      lx = e.clientX; ly = e.clientY
      velY = dx * 0.009
      velX = dy * 0.009
      rotY += velY
      rotX = Math.max(-1.1, Math.min(1.1, rotX + velX))
    }
    const up = () => { dragging = false }

    wrap.addEventListener('pointerdown', down)
    wrap.addEventListener('pointermove', move)
    wrap.addEventListener('pointerup', up)
    wrap.addEventListener('pointercancel', up)

    const project = (x: number, y: number, z: number, R: number) => {
      // Rotate Y then X
      const cy = Math.cos(rotY), sy = Math.sin(rotY)
      const x1 = x * cy + z * sy
      const z1 = -x * sy + z * cy
      const cx = Math.cos(rotX), sx = Math.sin(rotX)
      const y2 = y * cx - z1 * sx
      const z2 = y * sx + z1 * cx
      const fov = 3.1 / (3.1 - z2)
      return {
        sx: W * 0.5 + x1 * R * fov,
        sy: H * 0.5 + y2 * R * fov,
        z: z2,
        fov,
      }
    }

    let pulse = 0
    const off = onFrame(() => {
      const rect = wrap.getBoundingClientRect()
      if (rect.bottom < -50 || rect.top > window.innerHeight + 50) return

      if (!dragging && !still) {
        rotY += velY
        rotX += velX
        velY += (0.0042 - velY) * 0.04
        velX *= 0.92
        rotX += (0.24 - rotX) * 0.015
      }
      pulse += 0.035

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, W, H)

      const R = Math.min(W, H) * 0.36

      // Soft ambient core glow
      const g = ctx.createRadialGradient(W * 0.5, H * 0.5, 2, W * 0.5, H * 0.5, R * 1.25)
      g.addColorStop(0, 'rgba(227, 67, 47, 0.24)')
      g.addColorStop(0.55, 'rgba(227, 67, 47, 0.06)')
      g.addColorStop(1, 'rgba(227, 67, 47, 0)')
      ctx.fillStyle = g
      ctx.fillRect(0, 0, W, H)

      // Project sphere nodes
      const proj = pts.map((p) => ({ ...project(p.x, p.y, p.z, R), hot: p.hot }))

      // Subtle latitude/network lines between close front nodes
      ctx.lineWidth = 0.75
      for (let i = 0; i < proj.length; i++) {
        const a = proj[i]
        if (a.z < -0.25) continue
        for (let j = i + 1; j < Math.min(proj.length, i + 14); j++) {
          const b = proj[j]
          const d = Math.hypot(a.sx - b.sx, a.sy - b.sy)
          if (d < R * 0.34) {
            const al = (1 - d / (R * 0.34)) * ((a.z + 1) * 0.14)
            ctx.strokeStyle = `rgba(246, 221, 214, ${al.toFixed(3)})`
            ctx.beginPath()
            ctx.moveTo(a.sx, a.sy)
            ctx.lineTo(b.sx, b.sy)
            ctx.stroke()
          }
        }
      }

      // Draw sphere nodes
      for (const p of proj) {
        const alpha = 0.15 + (p.z + 1) * 0.42
        const rad = (p.hot ? 2.3 : 1.35) * p.fov
        ctx.fillStyle = p.hot
          ? `rgba(255, 106, 82, ${Math.min(1, alpha + 0.25).toFixed(3)})`
          : `rgba(246, 221, 214, ${alpha.toFixed(3)})`
        ctx.beginPath()
        ctx.arc(p.sx, p.sy, rad, 0, Math.PI * 2)
        ctx.fill()
      }

      // Draw glowing 3D sculptural TEDx "X" at the core
      ctx.save()
      ctx.lineCap = 'round'
      for (const [a3, b3] of xEdges) {
        const a = project(a3[0], a3[1], a3[2], R)
        const b = project(b3[0], b3[1], b3[2], R)
        ctx.strokeStyle = 'rgba(227, 67, 47, 0.38)'
        ctx.lineWidth = 7 * ((a.fov + b.fov) * 0.5)
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()

        ctx.strokeStyle = 'rgba(255, 195, 180, 0.92)'
        ctx.lineWidth = 2.1 * ((a.fov + b.fov) * 0.5)
        ctx.beginPath()
        ctx.moveTo(a.sx, a.sy)
        ctx.lineTo(b.sx, b.sy)
        ctx.stroke()
      }
      ctx.restore()

      // Pulsing Elbląg beacon on the sphere (approx 54°N, 19°E)
      const lat = (54.15 * Math.PI) / 180
      const lon = (19.4 * Math.PI) / 180
      const ex = Math.cos(lat) * Math.sin(lon)
      const ey = -Math.sin(lat)
      const ez = Math.cos(lat) * Math.cos(lon)
      const ep = project(ex, ey, ez, R)
      if (ep.z > -0.2) {
        const ringR = 5 + ((Math.sin(pulse) + 1) * 0.5) * 11
        ctx.strokeStyle = `rgba(255, 106, 82, ${(0.65 - ringR / 28).toFixed(2)})`
        ctx.lineWidth = 1.4
        ctx.beginPath()
        ctx.arc(ep.sx, ep.sy, ringR, 0, Math.PI * 2)
        ctx.stroke()

        ctx.fillStyle = '#ff6a52'
        ctx.beginPath()
        ctx.arc(ep.sx, ep.sy, 4.2, 0, Math.PI * 2)
        ctx.fill()

        ctx.font = '600 11px "Inter Variable", system-ui, sans-serif'
        ctx.fillStyle = 'rgba(246, 221, 214, 0.9)'
        ctx.fillText('✕ ELBLĄG', ep.sx + 10, ep.sy + 4)
      }
    })

    return () => {
      off()
      ro.disconnect()
      wrap.removeEventListener('pointerdown', down)
      wrap.removeEventListener('pointermove', move)
      wrap.removeEventListener('pointerup', up)
      wrap.removeEventListener('pointercancel', up)
    }
  }, [])

  return (
    <div className="orb3d" ref={wrapRef} aria-label="Interaktywna kula 3D sieci TEDx z punktem Elbląga — przeciągnij, aby obrócić">
      <canvas ref={cvRef} />
      <span className="orb3d__hint">⟳ Przeciągnij myszką, aby obrócić 3D</span>
    </div>
  )
}
