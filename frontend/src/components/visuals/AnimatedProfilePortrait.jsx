import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Sparkles } from 'lucide-react'

/**
 * Interactive 3D-tilt cosmic portrait frame with rotating plasma halo,
 * orbiting satellite nodes, holographic shimmer, and gentle levitation.
 */
const AnimatedProfilePortrait = ({
  src = '/images/profile.jpg',
  alt = 'Yash Dhonde',
}) => {
  const cardRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [12, -12]), {
    stiffness: 180,
    damping: 20,
  })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), {
    stiffness: 180,
    damping: 20,
  })

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect()
    if (!rect) return
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(x)
    mouseY.set(y)
  }

  const handleMouseLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <div
      className="relative flex items-center justify-center py-6 select-none"
      style={{ perspective: 1000 }}
    >
      {/* Ambient Deep Space Aura */}
      <div
        aria-hidden="true"
        className="absolute w-56 h-56 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-[#7042f8]/35 via-[#b49bff]/20 to-cyan-500/30 blur-3xl animate-pulse-slow pointer-events-none"
      />

      {/* Outer Orbiting Ring + Satellite Stars */}
      <div
        aria-hidden="true"
        className="absolute w-[245px] h-[245px] sm:w-[346px] sm:h-[346px] rounded-full border border-dashed border-[#7042f8]/40 animate-orbit pointer-events-none"
      >
        <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 sm:w-3 sm:h-3 rounded-full bg-cyan-400 shadow-[0_0_12px_#22d3ee]" />
        <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full bg-[#b49bff] shadow-[0_0_10px_#b49bff]" />
      </div>

      {/* Counter-Rotating Inner Ring */}
      <div
        aria-hidden="true"
        className="absolute w-[222px] h-[222px] sm:w-[314px] sm:h-[314px] rounded-full border border-[#2A0E61]/80 animate-orbit-reverse pointer-events-none"
      >
        <span className="absolute top-1/2 -right-1 -translate-y-1/2 w-2 h-2 rounded-full bg-purple-400 shadow-[0_0_10px_#7042f8]" />
      </div>

      {/* Levitating + 3D Mouse-Tilt Card */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="relative group w-[205px] h-[248px] sm:w-[270px] sm:h-[325px] rounded-[24px] sm:rounded-[26px] p-[2.5px] cursor-pointer shadow-[0_0_40px_rgba(112,66,248,0.4)]"
      >
        {/* Spinning Conic Plasma Border */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-[26px] overflow-hidden pointer-events-none"
        >
          <div
            className="absolute -inset-[50%] animate-orbit"
            style={{
              background:
                'conic-gradient(from 0deg, #7042f8, #22d3ee, #e879f9, #7042f8)',
            }}
          />
        </div>

        {/* Inner Portrait Container */}
        <div className="relative w-full h-full rounded-[24px] overflow-hidden bg-[#030014]">
          <motion.img
            src={src}
            alt={alt}
            width="270"
            height="325"
            loading="lazy"
            decoding="async"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="w-full h-full object-cover object-top filter contrast-[1.04] saturate-[1.06]"
          />

          {/* Cosmic Edge Vignette for Seamless #030014 Integration */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#030014] via-[#030014]/15 to-transparent pointer-events-none"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-tr from-[#7042f8]/20 via-transparent to-cyan-500/15 opacity-70 group-hover:opacity-90 transition-opacity pointer-events-none"
          />

          {/* Holographic Shimmer Sweep on Hover */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-x-[320%] transition-all duration-1000 ease-out"
          />

          {/* Bottom Cosmic Identity Tag */}
          <div className="absolute bottom-3 inset-x-3 flex items-center justify-between px-3 py-2 rounded-xl bg-[#030014]/80 border border-[#7042f8]/50 backdrop-blur-md">
            <div>
              <p className="text-xs font-bold text-white leading-tight">Yash Dhonde</p>
              <p className="text-[10px] text-cyan-300 font-medium">MERN &amp; AI Engineer</p>
            </div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#7042f8]/25 border border-[#b49bff]/40 text-[10px] text-purple-200">
              <Sparkles className="w-2.5 h-2.5 text-[#b49bff]" />
              Live
            </span>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default AnimatedProfilePortrait
