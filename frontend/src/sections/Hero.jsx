import { motion } from 'framer-motion'
import { Sparkles, ArrowRight } from 'lucide-react'
import BlackholeHorizon from '@/components/background/BlackholeHorizon'
import HeroOrbitVisual from '@/components/visuals/HeroOrbitVisual'
import { personalInfo } from '@/data/personalInfo'

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex flex-col w-full overflow-hidden pt-[92px] sm:pt-[110px] lg:pt-[118px] pb-10 sm:pb-12"
    >
      {/* Signature Space Portfolio Blackhole Event Horizon */}
      <BlackholeHorizon />

      <div className="relative z-20 flex flex-col lg:flex-row items-center justify-between px-4 sm:px-12 lg:px-20 mt-2 sm:mt-4 lg:mt-6 w-full max-w-7xl mx-auto gap-8 lg:gap-10">
        {/* Left Hero Content */}
        <div className="h-full w-full flex flex-col gap-4 sm:gap-5 justify-center items-center text-center lg:items-start lg:text-start">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="Welcome-box py-[7px] px-[12px] sm:py-[8px] sm:px-[14px] border border-[#7042f88b] opacity-95"
          >
            <Sparkles className="text-[#b49bff] mr-2 sm:mr-[10px] h-4 w-4" />
            <span className="Welcome-text text-xs sm:text-[13px] font-medium">
              {personalInfo.role} Portfolio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-1.5 sm:gap-2 mt-1 text-3xl sm:text-5xl lg:text-6xl font-bold text-white max-w-[620px] leading-[1.15]"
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
            className="text-sm sm:text-lg text-gray-400 my-1.5 sm:my-3 max-w-[580px] leading-relaxed"
          >
            {personalInfo.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="flex flex-row flex-wrap items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-1 sm:pt-2 w-full sm:w-auto"
          >
            <a
              href="#projects"
              className="py-2.5 px-6 sm:px-7 button-primary text-center text-white cursor-pointer rounded-lg text-sm sm:text-base font-medium inline-flex items-center justify-center gap-2 flex-1 sm:flex-initial min-w-[140px]"
            >
              Learn More! <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              className="py-2.5 px-5 sm:px-6 rounded-lg border border-[#2A0E61] bg-[#030014]/70 text-gray-200 hover:text-white hover:border-[#7042f8] transition-all text-sm sm:text-base font-medium text-center flex-1 sm:flex-initial min-w-[130px]"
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
