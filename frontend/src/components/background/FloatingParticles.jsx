import { useEffect, useState } from 'react'

const FloatingParticles = ({ count = 15 }) => {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const generateParticles = () => {
      const newParticles = []
      const colors = ['#6366F1', '#8B5CF6', '#22D3EE']
      for (let i = 0; i < count; i++) {
        const x = Math.random() * 100
        const y = Math.random() * 100
        const size = Math.random() * 4 + 2
        const duration = Math.random() * 6 + 4
        const delay = Math.random() * 5
        const tx = (Math.random() - 0.5) * 60
        const ty = (Math.random() - 0.5) * 60
        const color = colors[Math.floor(Math.random() * colors.length)]
        newParticles.push({
          id: i,
          x,
          y,
          size,
          duration,
          delay,
          tx,
          ty,
          color,
        })
      }
      setParticles(newParticles)
    }
    generateParticles()
  }, [count])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: p.color,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: `0 0 15px ${p.color}`,
          }}
        />
      ))}
    </div>
  )
}

export default FloatingParticles
