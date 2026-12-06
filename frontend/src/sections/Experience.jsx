import { motion } from 'framer-motion'
import { Briefcase, CheckCircle2 } from 'lucide-react'

const Experience = ({ experience = [] }) => {
  return (
    <section
      id="experience"
      className="relative z-20 py-14 sm:py-20 px-4 sm:px-10 max-w-5xl mx-auto"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-14"
      >
        <h2 className="text-3xl sm:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-3">
          Experience &amp; Journey
        </h2>
        <p className="text-gray-400 text-sm sm:text-base max-w-xl mx-auto">
          Building scalable MERN systems while advancing in AI &amp; Data Science.
        </p>
      </motion.div>

      <div className="relative space-y-6 sm:space-y-8 before:absolute before:left-[15px] sm:before:left-[19px] before:top-2 before:bottom-2 before:w-[2px] before:bg-gradient-to-b before:from-[#7042f8] before:via-[#2A0E61] before:to-cyan-500/40">
        {experience.map((item, idx) => (
          <motion.div
            key={item.title + idx}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            className="relative pl-10 sm:pl-12"
          >
            <div className="absolute left-0 top-5 w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#09031D] border border-[#7042f8] shadow-[0_0_18px_rgba(112,66,248,0.6)] flex items-center justify-center text-[#b49bff]">
              <Briefcase className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </div>

            <div className="cosmic-card rounded-2xl p-5 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                <div>
                  <h3 className="text-xl font-bold text-white">{item.title}</h3>
                  <p className="text-sm font-medium text-[#b49bff]">{item.company}</p>
                </div>
                <span className="inline-flex w-fit px-3 py-1 rounded-full text-xs font-medium bg-[#030014] border border-[#2A0E61] text-cyan-300">
                  {item.duration}
                </span>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed mb-4">
                {item.description}
              </p>

              <ul className="space-y-2">
                {item.responsibilities?.map((resp) => (
                  <li key={resp} className="flex items-start gap-2.5 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 mt-0.5 shrink-0" />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Experience
