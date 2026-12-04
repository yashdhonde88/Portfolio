import { useEffect, useState } from 'react'

const StarBackground = ({ starCount = 120 }) => {
  const [stars, setStars] = useState([])

  useEffect(() => {
    const generateStars = () => {
      const newStars = []
      for (let i = 0; i < starCount; i++) {
        const x = Math.random() * 100
        const y = Math.random() * 100
        const size = Math.random() * 2 + 1
        const duration = Math.random() * 4 + 2
        const delay = Math.random() * 5
        const opacity = Math.random() * 0.8 + 0.2
        newStars.push({
          id: i,
          x,
          y,
          size,
          duration,
          delay,
          opacity,
        })
      }
      setStars(newStars)
    }
    generateStars()
  }, [starCount])

  return (
    <div className="starfield">
      {stars.map((star) => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            opacity: star.opacity,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
    </div>
  )
}

export default StarBackground
