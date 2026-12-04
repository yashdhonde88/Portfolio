import { useEffect, useState } from 'react'

const ShootingStars = ({ count = 3 }) => {
  const [stars, setStars] = useState([])

  useEffect(() => {
    const generateStars = () => {
      const newStars = []
      for (let i = 0; i < count; i++) {
        const top = Math.random() * 40
        const left = Math.random() * 100
        const duration = Math.random() * 2 + 1
        const delay = Math.random() * 8
        const width = Math.random() * 80 + 40
        newStars.push({
          id: i,
          top,
          left,
          duration,
          delay,
          width,
        })
      }
      setStars(newStars)
    }
    generateStars()
  }, [count])

  return (
    <div className="shooting-stars-container fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {stars.map((star) => (
        <div
          key={star.id}
          className="shooting-star"
          style={{
            top: `${star.top}%`,
            left: `${star.left}%`,
            width: `${star.width}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export default ShootingStars
