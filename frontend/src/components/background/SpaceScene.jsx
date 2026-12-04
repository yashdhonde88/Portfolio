import { useRef, useEffect } from 'react'

const SpaceScene = () => {
  const containerRef = useRef(null)

  useEffect(() => {
    // Placeholder for optional Three.js orbital scene.
    // React Three Fiber is only used where it genuinely improves the visual experience.
    // Keep this lightweight to avoid performance issues.
    return () => {}
  }, [])

  if (!containerRef.current) return null
  return <div ref={containerRef} className="fixed inset-0 z-0 opacity-30 pointer-events-none" />
}

export default SpaceScene
