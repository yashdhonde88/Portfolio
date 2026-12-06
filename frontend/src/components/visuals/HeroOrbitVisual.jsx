import { motion } from 'framer-motion'
import TechIcon from '@/components/common/TechIcon'

const ORBIT_NODES = [
  { icon: 'react', label: 'React', x: '18%', y: '18%', delay: 0 },
  { icon: 'node', label: 'Node.js', x: '78%', y: '16%', delay: 0.4 },
  { icon: 'mongodb', label: 'MongoDB', x: '84%', y: '56%', delay: 0.8 },
  { icon: 'express', label: 'Express', x: '20%', y: '78%', delay: 1.2 },
  { icon: 'tailwind', label: 'Tailwind', x: '72%', y: '82%', delay: 1.6 },
  { icon: 'javascript', label: 'JavaScript', x: '11%', y: '48%', delay: 0.6 },
  { icon: 'python', label: 'Python', x: '48%', y: '10%', delay: 1.0 },
  { icon: 'git', label: 'Git', x: '50%', y: '88%', delay: 1.4 },
]

/**
 * Cosmic Hero tech constellation with Yash's animated glowing portrait in the center core
 */
const HeroOrbitVisual = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="relative w-full max-w-[305px] sm:max-w-[430px] lg:max-w-[500px] aspect-square flex items-center justify-center select-none"
    >
      {/* Ambient cosmic glow */}
      <div className="absolute inset-6 sm:inset-8 rounded-full bg-gradient-to-tr from-[#7042f8]/30 via-[#2A0E61]/25 to-cyan-500/20 blur-3xl animate-pulse-slow" />

      {/* Outer dashed orbital ring */}
      <div className="absolute w-[84%] h-[84%] rounded-full border border-dashed border-[#7042f8]/35 animate-orbit" />

      {/* Middle subtle orbital ring */}
      <div className="absolute w-[58%] h-[58%] rounded-full border border-[#7042f8]/40 animate-orbit-reverse" />

      {/* Inner radial grid lines */}
      <svg
        viewBox="0 0 400 400"
        className="absolute inset-0 w-full h-full opacity-35"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cosmicLine" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#7042f8" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#22d3ee" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <line x1="200" y1="30" x2="200" y2="370" stroke="url(#cosmicLine)" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="30" y1="200" x2="370" y2="200" stroke="url(#cosmicLine)" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="75" y1="75" x2="325" y2="325" stroke="url(#cosmicLine)" strokeWidth="0.75" strokeDasharray="4 6" />
        <line x1="325" y1="75" x2="75" y2="325" stroke="url(#cosmicLine)" strokeWidth="0.75" strokeDasharray="4 6" />
      </svg>

      {/* Center Core Animated Portrait */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        whileHover={{ scale: 1.07 }}
        className="relative z-10 w-24 h-24 sm:w-36 sm:h-36 lg:w-44 lg:h-44 rounded-full p-[2.5px] sm:p-[3px] shadow-[0_0_40px_rgba(112,66,248,0.55)] cursor-pointer group"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full overflow-hidden"
        >
          <div
            className="w-full h-full animate-orbit"
            style={{
              background:
                'conic-gradient(from 0deg, #7042f8, #22d3ee, #e879f9, #7042f8)',
            }}
          />
        </div>
        <div className="relative w-full h-full rounded-full overflow-hidden bg-[#030014] border-2 border-[#030014]">
          <img
            src="/images/profile-thumb.jpg"
            alt="Yash Devendra Dhonde"
            width="176"
            height="176"
            fetchPriority="high"
            decoding="async"
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030014]/70 via-transparent to-[#7042f8]/15 pointer-events-none" />
        </div>
      </motion.div>

      {/* Floating Tech Stack Nodes */}
      {ORBIT_NODES.map((node) => (
        <motion.div
          key={node.icon}
          style={{ left: node.x, top: node.y }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            duration: 3.6,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: node.delay,
          }}
          whileHover={{ scale: 1.15 }}
          title={node.label}
          className="absolute -translate-x-1/2 -translate-y-1/2 z-20 group"
        >
          <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-xl bg-[#09031D]/90 border border-[#2A0E61] group-hover:border-[#7042f8] shadow-[0_0_16px_rgba(42,14,97,0.65)] group-hover:shadow-[0_0_25px_rgba(112,66,248,0.6)] flex items-center justify-center backdrop-blur-md transition-all duration-300">
            <TechIcon icon={node.icon} className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
          </div>
          <span className="pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity absolute left-1/2 -translate-x-1/2 -bottom-7 px-2 py-0.5 rounded bg-[#09031D] border border-[#7042f8]/50 text-[10px] text-purple-200 whitespace-nowrap">
            {node.label}
          </span>
        </motion.div>
      ))}
    </motion.div>
  )
}

export default HeroOrbitVisual
