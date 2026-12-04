import { useEffect, useState, useCallback } from 'react'

export function useScrollAnimation({ threshold = 0.15, rootMargin = '-10% 0px -60% 0px' } = {}) {
  const [refs, setRefs] = useState([])
  const [visible, setVisible] = useState(new Set())

  const register = useCallback((node) => {
    if (node && !refs.includes(node)) {
      setRefs((prev) => [...prev, node])
    }
  }, [refs])

  useEffect(() => {
    if (!refs.length || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible((prev) => new Set([...prev, entry.target]))
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold, rootMargin },
    )

    refs.forEach((ref) => observer.observe(ref))

    return () => observer.disconnect()
  }, [refs, threshold, rootMargin])

  return { register, visible, isVisible: (ref) => visible.has(ref) }
}
