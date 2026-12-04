import { useEffect, useState } from 'react'

export function useActiveSection(ids, options = {}) {
  const [activeId, setActiveId] = useState(ids[0] || null)

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { threshold: 0.25, rootMargin: '-10% 0px -75% 0px', ...options },
    )

    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [ids, options.threshold, options.rootMargin])

  return activeId
}
