import { motion } from 'framer-motion'
import { GraduationCap, Calendar, Award, Sparkles } from 'lucide-react'
import { educationHistory, certifications } from '@/data/experience'

const Education = () => {
  return (
    <section
      id="education"
      className="relative z-20 py-12 sm:py-16 px-4 sm:px-10 max-w-6xl mx-auto space-y-12 sm:space-y-16"
    >
      {/* Education History */}
      <div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl sm:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-2">
            Education
          </h2>
          <p className="text-gray-400 text-sm sm:text-base">
            Academic qualifications and engineering foundation.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {educationHistory.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="cosmic-card rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-[#7042f8]/30 to-cyan-500/20 border border-[#7042f8]/60 flex items-center justify-center text-[#b49bff]">
                    <GraduationCap className="w-5 h-5" />
                  </div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#030014] border border-[#2A0E61] text-cyan-300">
                    <Calendar className="w-3 h-3" />
                    {edu.period}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-white leading-snug">{edu.degree}</h3>
                <p className="text-sm text-[#b49bff] font-medium mt-1.5">{edu.institution}</p>
              </div>

              <div className="mt-5 pt-4 border-t border-[#2A0E61]/60">
                <span className="text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                  {edu.score}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Certifications & Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="cosmic-card rounded-2xl p-5 sm:p-10"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="Welcome-box py-[6px] px-[12px] border border-[#7042f88b] mb-3">
              <Sparkles className="text-[#b49bff] mr-2 h-4 w-4" />
              <span className="Welcome-text text-[12px] font-medium">Credentials</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">
              Certifications &amp;{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500">
                Achievements
              </span>
            </h3>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certifications.map((cert) => (
            <div
              key={cert.title}
              className="p-4 rounded-xl bg-[#030014]/85 border border-[#2A0E61] hover:border-[#7042f8]/70 transition-colors flex items-start gap-3.5"
            >
              <div className="w-9 h-9 rounded-lg bg-[#7042f8]/15 border border-[#7042f8]/40 flex items-center justify-center text-cyan-300 shrink-0 mt-0.5">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <p className="text-sm font-semibold text-white leading-snug">{cert.title}</p>
                <p className="text-xs text-[#b49bff] mt-1">{cert.issuer}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

export default Education
