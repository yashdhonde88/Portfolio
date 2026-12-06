import { useEffect, useRef } from 'react'

const StarCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId
    let isPageVisible = !document.hidden
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const STAR_COUNT = width < 640 ? 400 : Math.min(950, Math.floor((width * height) / 1800))
    const stars = Array.from({ length: STAR_COUNT }, () => {
      // Uniform distribution in a 3D sphere of radius 1.2
      const u = Math.random()
      const v = Math.random()
      const theta = 2 * Math.PI * u
      const phi = Math.acos(2 * v - 1)
      const r = 0.25 + Math.cbrt(Math.random()) * 1.15

      const tintRoll = Math.random()
      let color = '255, 255, 255'
      if (tintRoll > 0.86) color = '180, 155, 255'
      else if (tintRoll > 0.75) color = '103, 232, 249'

      return {
        x: r * Math.sin(phi) * Math.cos(theta),
        y: r * Math.sin(phi) * Math.sin(theta),
        z: r * Math.cos(phi),
        size: 0.7 + Math.random() * 1.35,
        color,
        twinkleOffset: Math.random() * Math.PI * 2,
      }
    })

    let angleX = 0
    let angleY = 0
    let mouseX = 0
    let mouseY = 0

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / width - 0.5) * 0.08
      mouseY = (e.clientY / height - 0.5) * 0.08
    }

    window.addEventListener('resize', handleResize)
    window.addEventListener('mousemove', handleMouseMove, { passive: true })

    const render = (time) => {
      ctx.clearRect(0, 0, width, height)

      if (!prefersReducedMotion) {
        angleX += 0.00045
        angleY += 0.00065
      }

      const rotX = angleX + mouseY
      const rotY = angleY + mouseX
      const cosX = Math.cos(rotX)
      const sinX = Math.sin(rotX)
      const cosY = Math.cos(rotY)
      const sinY = Math.sin(rotY)

      const focal = Math.max(width, height) * 0.65
      const cx = width / 2
      const cy = height / 2

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]

        // Rotate around Y then X
        const x1 = s.x * cosY - s.z * sinY
        const z1 = s.z * cosY + s.x * sinY
        const y2 = s.y * cosX - z1 * sinX
        const z2 = z1 * cosX + s.y * sinX

        const depth = z2 + 1.8
        if (depth <= 0.1) continue

        const scale = focal / depth
        const sx = cx + x1 * scale
        const sy = cy + y2 * scale

        if (sx < -5 || sx > width + 5 || sy < -5 || sy > height + 5) continue

        const twinkle = 0.55 + 0.45 * Math.sin(time * 0.0018 + s.twinkleOffset)
        const alpha = Math.min(1, Math.max(0.12, (1.6 - depth * 0.45) * twinkle))
        const radius = Math.max(0.45, (s.size / depth) * 1.15)

        ctx.beginPath()
        ctx.arc(sx, sy, radius, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${s.color}, ${alpha.toFixed(3)})`
        ctx.fill()
      }

      if (!prefersReducedMotion && isPageVisible) {
        animationFrameId = requestAnimationFrame(render)
      }
    }

    const handleVisibility = () => {
      isPageVisible = !document.hidden
      if (isPageVisible && !prefersReducedMotion) {
        cancelAnimationFrame(animationFrameId)
        animationFrameId = requestAnimationFrame(render)
      }
    }
    document.addEventListener('visibilitychange', handleVisibility)

    animationFrameId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(animationFrameId)
      document.removeEventListener('visibilitychange', handleVisibility)
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-[1] w-full h-full pointer-events-none"
    />
  )
}

export default StarCanvas
