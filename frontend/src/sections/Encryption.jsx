import { motion } from 'framer-motion'
import { ShieldCheck } from 'lucide-react'

/**
 * Recreates the iconic Encryption / Performance & Security section from spaceportfolio.netlify.app
 */
const Encryption = () => {
  return (
    <section className="relative z-20 flex flex-col items-center justify-center min-h-[75vh] w-full py-24 px-6 overflow-hidden">
      {/* Top Heading */}
      <motion.div
        initial={{ opacity: 0, y: -25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-3xl sm:text-[40px] font-medium text-center text-gray-200 z-20 mb-14"
      >
        Performance{' '}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
          &amp;
        </span>{' '}
        Security
      </motion.div>

      {/* Center Cosmic Tunnel Aura & Encrypted Rings */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center z-0"
      >
        <div className="w-[460px] h-[460px] sm:w-[620px] sm:h-[620px] rounded-full border border-[#7042f8]/20 animate-orbit flex items-center justify-center">
          <div className="w-[74%] h-[74%] rounded-full border border-dashed border-cyan-500/20 animate-orbit-reverse flex items-center justify-center">
            <div className="w-[58%] h-[58%] rounded-full bg-gradient-to-tr from-[#7042f8]/25 via-[#2A0E61]/30 to-cyan-500/20 blur-2xl" />
          </div>
        </div>
      </div>

      {/* Interactive Hover Padlock (LockTop lifts on hover like spaceportfolio.netlify.app) */}
      <div className="flex flex-col items-center justify-center z-20 my-6">
        <div className="flex flex-col items-center group cursor-pointer w-auto h-auto">
          {/* Lock Shackle (LockTop) */}
          <svg
            viewBox="0 0 80 54"
            className="w-14 h-10 translate-y-4 transition-transform duration-300 group-hover:translate-y-0"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="lockShackle" x1="0" y1="0" x2="80" y2="54">
                <stop offset="0%" stopColor="#E5E7EB" />
                <stop offset="50%" stopColor="#B49BFF" />
                <stop offset="100%" stopColor="#9CA3AF" />
              </linearGradient>
            </defs>
            <path
              d="M18 52 V26 C18 13.85 27.85 4 40 4 C52.15 4 62 13.85 62 26 V52"
              fill="none"
              stroke="url(#lockShackle)"
              strokeWidth="9"
              strokeLinecap="round"
            />
          </svg>

          {/* Lock Body (LockMain) */}
          <div className="relative z-10 w-20 h-16 rounded-xl bg-gradient-to-b from-[#1a0d47] to-[#08021c] border border-[#7042f8]/70 shadow-[0_0_35px_rgba(112,66,248,0.5)] flex items-center justify-center">
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-purple-400 to-cyan-400 shadow-[0_0_12px_#22d3ee]" />
            <div className="absolute bottom-3 w-1.5 h-3.5 rounded-b-full bg-cyan-300/90" />
          </div>
        </div>

        {/* Encryption Pill Badge */}
        <div className="Welcome-box px-[16px] py-[6px] z-20 border my-[24px] border-[#7042f88b] opacity-95">
          <ShieldCheck className="w-4 h-4 text-[#b49bff] mr-2" />
          <span className="Welcome-text text-[12px] font-medium">Encryption</span>
        </div>
      </div>

      {/* Bottom Tagline */}
      <div className="z-20 mt-4 px-4 text-center max-w-xl">
        <p className="cursive text-[22px] sm:text-[24px] font-medium text-gray-300 mb-2">
          Secure your data with end-to-end encryption.
        </p>
        <p className="text-xs sm:text-sm text-gray-400">
          Powered by Express Helmet headers, XSS sanitization, rate limiting &amp; MongoDB Atlas persistence.
        </p>
      </div>
    </section>
  )
}

export default Encryption
