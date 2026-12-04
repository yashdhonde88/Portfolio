import { useEffect, useRef } from 'react'

/**
 * Recreates the iconic top blackhole event-horizon arc from spaceportfolio.netlify.app
 * using a crisp animated plasma ring & cosmic singularity canvas + layered CSS aura.
 */
const BlackholeHorizon = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frameId
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      canvas.width = canvas.offsetWidth * Math.min(window.devicePixelRatio || 1, 2)
      canvas.height = canvas.offsetHeight * Math.min(window.devicePixelRatio || 1, 2)
    }
    resize()
    window.addEventListener('resize', resize)

    const particles = Array.from({ length: 160 }, () => ({
      angle: Math.random() * Math.PI * 2,
      radiusFactor: 0.72 + Math.random() * 0.34,
      speed: 0.002 + Math.random() * 0.005,
      size: 0.8 + Math.random() * 2,
      hue: Math.random() > 0.35 ? '168, 85, 247' : '34, 211, 238',
      alpha: 0.25 + Math.random() * 0.65,
    }))

    const draw = (t) => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const cx = w / 2
      const cy = h * 0.04
      const rx = Math.min(w * 0.44, 620)
      const ry = Math.min(h * 0.5, 210)

      // Outer accretion aura
      const auraGrad = ctx.createRadialGradient(cx, cy + ry * 0.15, rx * 0.2, cx, cy + ry * 0.2, rx * 1.1)
      auraGrad.addColorStop(0, 'rgba(112, 66, 248, 0.36)')
      auraGrad.addColorStop(0.42, 'rgba(139, 92, 246, 0.18)')
      auraGrad.addColorStop(0.75, 'rgba(34, 211, 238, 0.06)')
      auraGrad.addColorStop(1, 'rgba(3, 0, 20, 0)')

      ctx.fillStyle = auraGrad
      ctx.fillRect(0, 0, w, h)

      // Swirling plasma rings around the event horizon
      for (let ring = 0; ring < 3; ring++) {
        ctx.beginPath()
        const offset = ring * 12
        const pulse = Math.sin(t * 0.0012 + ring) * 3
        ctx.ellipse(cx, cy, rx + offset + pulse, ry + offset * 0.45, 0, 0.08 * Math.PI, 0.92 * Math.PI)
        const strokeGrad = ctx.createLinearGradient(cx - rx, cy, cx + rx, cy)
        strokeGrad.addColorStop(0, 'rgba(112, 66, 248, 0)')
        strokeGrad.addColorStop(0.25, ring === 0 ? 'rgba(180, 155, 255, 0.85)' : 'rgba(112, 66, 248, 0.45)')
        strokeGrad.addColorStop(0.5, 'rgba(232, 121, 249, 0.9)')
        strokeGrad.addColorStop(0.75, ring === 0 ? 'rgba(34, 211, 238, 0.65)' : 'rgba(112, 66, 248, 0.45)')
        strokeGrad.addColorStop(1, 'rgba(34, 211, 238, 0)')
        ctx.strokeStyle = strokeGrad
        ctx.lineWidth = ring === 0 ? 3 : 1.5
        ctx.stroke()
      }

      // Singularity dark core masking upper inner arc
      const coreGrad = ctx.createRadialGradient(cx, cy - ry * 0.08, rx * 0.1, cx, cy, rx * 0.82)
      coreGrad.addColorStop(0, 'rgba(3, 0, 20, 0.98)')
      coreGrad.addColorStop(0.72, 'rgba(3, 0, 20, 0.9)')
      coreGrad.addColorStop(1, 'rgba(3, 0, 20, 0)')
      ctx.beginPath()
      ctx.ellipse(cx, cy, rx * 0.92, ry * 0.88, 0, 0, Math.PI * 2)
      ctx.fillStyle = coreGrad
      ctx.fill()

      // Orbiting plasma dust along lower event horizon arc
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        if (!prefersReducedMotion) p.angle += p.speed
        const px = cx + Math.cos(p.angle) * rx * p.radiusFactor
        const py = cy + Math.sin(p.angle) * ry * p.radiusFactor
        if (py < cy - 10) continue

        ctx.beginPath()
        ctx.arc(px, py, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`
        ctx.fill()
      }

      if (!prefersReducedMotion) {
        frameId = requestAnimationFrame(draw)
      }
    }

    frameId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-0 left-0 w-full h-[400px] z-[2] overflow-hidden select-none"
    >
      <canvas ref={canvasRef} className="w-full h-full" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#030014] to-transparent" />
    </div>
  )
}

export default BlackholeHorizon
