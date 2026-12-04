import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import BlackholeHorizon from '@/components/background/BlackholeHorizon'
import HeroOrbitVisual from '@/components/visuals/HeroOrbitVisual'
import { personalInfo } from '@/data/personalInfo'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col w-full overflow-hidden pt-[84px] sm:pt-[92px] pb-12"
    >
      {/* Signature Space Portfolio Blackhole Event Horizon */}
      <BlackholeHorizon />

      <div className="relative z-20 flex flex-col lg:flex-row items-center justify-between px-6 sm:px-12 lg:px-20 mt-2 sm:mt-4 lg:mt-6 w-full max-w-7xl mx-auto gap-10">
        {/* Left Hero Content */}
        <div className="h-full w-full flex flex-col gap-5 justify-center text-start">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="Welcome-box py-[8px] px-[14px] border border-[#7042f88b] opacity-95"
          >
            <Sparkles className="text-[#b49bff] mr-[10px] h-4 w-4" />
            <span className="Welcome-text text-[13px] font-medium">
              {personalInfo.role} Portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-2 mt-2 text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-[620px] leading-[1.12]"
          >
            <span>
              Providing{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                the best
              </span>
            </span>
            <span>project experience</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-base sm:text-lg text-gray-400 my-3 max-w-[580px] leading-relaxed"
          >
            {personalInfo.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#projects"
              className="py-2.5 px-7 button-primary text-center text-white cursor-pointer rounded-lg text-sm sm:text-base font-medium inline-flex items-center gap-2"
            >
              Learn More! <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="py-2.5 px-6 rounded-lg border border-[#2A0E61] bg-[#030014]/70 text-gray-200 hover:text-white hover:border-[#7042f8] transition-all text-sm sm:text-base font-medium"
            >
              Contact Me
            </a>
          </motion.div>
        </div>

        {/* Right Cosmic Tech Stack Orbit */}
        <div className="w-full flex justify-center items-center">
          <HeroOrbitVisual />
        </div>
      </div>
    </section>
  )
}

export default Hero
