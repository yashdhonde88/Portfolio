import { useEffect, useRef } from 'react'

/**
 * Clean, subtle interactive constellation network layered over soft
 * drifting purple/cyan aurora gradients for the Skills section.
 */
const SkillsCosmicBackdrop = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let frameId
    let inView = false
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = canvas.offsetWidth * dpr
      canvas.height = canvas.offsetHeight * dpr
    }
    resize()
    window.addEventListener('resize', resize)

    const mouse = { x: -9999, y: -9999, active: false }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      const dpr = canvas.width / rect.width
      const x = (e.clientX - rect.left) * dpr
      const y = (e.clientY - rect.top) * dpr
      if (y >= 0 && y <= canvas.height) {
        mouse.x = x
        mouse.y = y
        mouse.active = true
      } else {
        mouse.active = false
      }
    }

    const handleMouseLeave = () => {
      mouse.active = false
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('mouseleave', handleMouseLeave)

    const NODE_COUNT = 68
    const nodes = Array.from({ length: NODE_COUNT }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00045,
      vy: (Math.random() - 0.5) * 0.00045,
      radius: 1.2 + Math.random() * 1.6,
      isCyan: Math.random() > 0.68,
      phase: Math.random() * Math.PI * 2,
    }))

    const draw = (time) => {
      const w = canvas.width
      const h = canvas.height
      ctx.clearRect(0, 0, w, h)

      const maxDist = Math.min(w, h) * 0.22
      const mouseDist = Math.min(w, h) * 0.26

      // Update positions
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        if (!prefersReducedMotion) {
          n.x += n.vx
          n.y += n.vy
          if (n.x < 0 || n.x > 1) n.vx *= -1
          if (n.y < 0 || n.y > 1) n.vy *= -1
        }
      }

      // Draw fine constellation links between nearby nodes
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        const ax = a.x * w
        const ay = a.y * h

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const bx = b.x * w
          const by = b.y * h
          const dx = ax - bx
          const dy = ay - by
          const dist = Math.hypot(dx, dy)

          if (dist < maxDist) {
            const alpha = (1 - dist / maxDist) * 0.24
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(bx, by)
            ctx.strokeStyle =
              a.isCyan && b.isCyan
                ? `rgba(34, 211, 238, ${alpha.toFixed(3)})`
                : `rgba(167, 139, 250, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }

        // Connect gently to cursor when inside Skills section
        if (mouse.active) {
          const mdx = ax - mouse.x
          const mdy = ay - mouse.y
          const mDist = Math.hypot(mdx, mdy)
          if (mDist < mouseDist) {
            const alpha = (1 - mDist / mouseDist) * 0.42
            ctx.beginPath()
            ctx.moveTo(ax, ay)
            ctx.lineTo(mouse.x, mouse.y)
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha.toFixed(3)})`
            ctx.lineWidth = 1.1
            ctx.stroke()
          }
        }
      }

      // Draw glowing constellation stars
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const nx = n.x * w
        const ny = n.y * h
        const pulse = prefersReducedMotion ? 0.8 : 0.6 + 0.4 * Math.sin(time * 0.002 + n.phase)

        ctx.beginPath()
        ctx.arc(nx, ny, n.radius * 2.4, 0, Math.PI * 2)
        ctx.fillStyle = n.isCyan
          ? `rgba(34, 211, 238, ${(0.12 * pulse).toFixed(3)})`
          : `rgba(112, 66, 248, ${(0.16 * pulse).toFixed(3)})`
        ctx.fill()

        ctx.beginPath()
        ctx.arc(nx, ny, n.radius, 0, Math.PI * 2)
        ctx.fillStyle = n.isCyan
          ? `rgba(165, 243, 252, ${(0.85 * pulse).toFixed(3)})`
          : `rgba(221, 214, 254, ${(0.85 * pulse).toFixed(3)})`
        ctx.fill()
      }

      if (!prefersReducedMotion && inView && !document.hidden) {
        frameId = requestAnimationFrame(draw)
      }
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting
        if (inView && !prefersReducedMotion) {
          cancelAnimationFrame(frameId)
          frameId = requestAnimationFrame(draw)
        }
      },
      { threshold: 0.01 },
    )
    observer.observe(canvas)

    frameId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(frameId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden select-none"
    >
      {/* Soft Breathing Aurora Nebula Waves */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[780px] h-[380px] rounded-full bg-gradient-to-r from-[#7042f8]/20 via-[#b49bff]/10 to-cyan-500/20 blur-[110px] animate-pulse-slow" />
      <div className="absolute top-[30%] left-[20%] w-[360px] h-[260px] rounded-full bg-[#7042f8]/15 blur-[95px]" />
      <div className="absolute bottom-[20%] right-[18%] w-[360px] h-[260px] rounded-full bg-cyan-500/12 blur-[95px]" />

      {/* Interactive Constellation Network */}
      <canvas ref={canvasRef} className="relative w-full h-full opacity-90" />

      {/* Seamless Void Edge Fades */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#030014] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#030014] to-transparent" />
    </div>
  )
}

export default SkillsCosmicBackdrop
