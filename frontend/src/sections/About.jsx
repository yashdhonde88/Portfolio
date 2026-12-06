import { motion } from 'framer-motion'
import { Sparkles, GraduationCap, MapPin, Briefcase, Layers } from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'
import AnimatedProfilePortrait from '@/components/visuals/AnimatedProfilePortrait'

const HIGHLIGHTS = [
  { icon: Briefcase, label: 'Current Role', value: 'Full Stack Engineer Intern @ Signimus' },
  { icon: Layers, label: 'Core Stack', value: 'MERN, REST APIs, Material UI, JWT' },
  { icon: GraduationCap, label: 'Education', value: 'B.E. AI & Data Science (CGPA: 8.33/10)' },
  { icon: MapPin, label: 'Location', value: 'Pune, Maharashtra, India' },
]

const About = () => {
  return (
    <section
      id="about"
      className="relative z-20 py-10 sm:py-14 px-4 sm:px-12 lg:px-20 max-w-7xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6 }}
        className="cosmic-card rounded-2xl p-5 sm:p-10 lg:p-12 overflow-hidden relative"
      >
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#7042f8]/20 blur-[90px] pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-cyan-500/15 blur-[90px] pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Animated Cosmic Portrait */}
          <div className="lg:col-span-5 flex justify-center">
            <AnimatedProfilePortrait src="/images/profile.jpg" alt={personalInfo.name} />
          </div>

          {/* Right Bio & Highlights Grid */}
          <div className="lg:col-span-7 flex flex-col items-center text-center lg:items-start lg:text-left">
            <div className="Welcome-box py-[6px] px-[12px] border border-[#7042f88b] mb-4 sm:mb-5">
              <Sparkles className="text-[#b49bff] mr-2 h-4 w-4" />
              <span className="Welcome-text text-[12px] font-medium">About Me</span>
            </div>

            <h2 className="text-2xl sm:text-4xl font-bold text-white mb-4">
              {personalInfo.shortName} —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                MERN &amp; AI
              </span>{' '}
              Developer
            </h2>

            <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-7">
              I&apos;m <span className="text-white font-semibold">{personalInfo.name}</span>, a{' '}
              {personalInfo.education} student at{' '}
              <span className="text-purple-300">{personalInfo.college}</span>. With hands-on
              internship experience at Signimus Technologies and Codec Technologies, I build
              responsive UIs with React &amp; Material UI and scalable Node.js/Express/MongoDB APIs
              backed by strong DSA and OOP fundamentals.
            </p>

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 text-left">
              {HIGHLIGHTS.map((item, idx) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="p-4 rounded-xl bg-[#030014]/80 border border-[#2A0E61] hover:border-[#7042f8]/70 transition-colors"
                >
                  <div className="flex items-center gap-3 mb-1.5">
                    <div className="w-8 h-8 rounded-lg bg-[#7042f8]/15 border border-[#7042f8]/40 flex items-center justify-center text-[#b49bff]">
                      <item.icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-sm font-medium text-white leading-snug">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default About
