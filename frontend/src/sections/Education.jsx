import { motion } from 'framer-motion'
import { GraduationCap, MapPin, Calendar } from 'lucide-react'
import { education } from '@/data/experience'

const Education = () => {
  return (
    <section
      id="education"
      className="relative z-20 py-14 px-6 sm:px-10 max-w-4xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="cosmic-card rounded-2xl p-7 sm:p-10 flex flex-col sm:flex-row items-center gap-6"
      >
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#7042f8]/30 to-cyan-500/20 border border-[#7042f8]/60 shadow-[0_0_25px_rgba(112,66,248,0.4)] flex items-center justify-center shrink-0">
          <GraduationCap className="w-8 h-8 text-[#b49bff]" />
        </div>

        <div className="flex-1 text-center sm:text-left">
          <span className="text-[11px] uppercase tracking-widest text-cyan-400 font-semibold">
            Academic Background
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
            {education.degree}
          </h3>
          <p className="text-sm sm:text-base text-[#b49bff] font-medium mt-1">
            {education.college}
          </p>
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-xs text-gray-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-purple-400" />
              {education.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-cyan-400" />
              {education.period}
            </span>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

export default Education
