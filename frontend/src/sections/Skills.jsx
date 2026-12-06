import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import TechIcon from '@/components/common/TechIcon'
import SkillsCosmicBackdrop from '@/components/background/SkillsCosmicBackdrop'
import { coreConcepts } from '@/data/skills'

const Skills = ({ skills = [] }) => {
  const rows = [1, 2, 3, 4].map((rowNum) =>
    skills.filter((s) => s.row === rowNum).sort((a, b) => a.order - b.order),
  )

  return (
    <section
      id="skills"
      className="relative z-20 flex flex-col items-center justify-center gap-3 h-full overflow-hidden py-14 sm:py-24 px-4 sm:px-6"
    >
      {/* Animated Interactive Constellation & Aurora Background */}
      <SkillsCosmicBackdrop />

      {/* Skill Text Header */}
      <div className="w-full h-auto flex flex-col items-center justify-center text-center mb-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="Welcome-box py-[8px] px-[12px] border border-[#7042f88b] opacity-90"
        >
          <Sparkles className="text-[#b49bff] mr-[10px] h-4 w-4" />
          <span className="Welcome-text text-[13px] font-medium">
            Think better with MERN &amp; AI
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-3xl sm:text-[34px] text-white font-semibold mt-[14px] text-center mb-[10px]"
        >
          Making apps with modern technologies
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="cursive text-[22px] sm:text-[26px] text-gray-300 mb-6 text-center"
        >
          Never miss a task, deadline or idea.
        </motion.p>
      </div>

      {/* Pyramid Rows of Glowing Tech Icons */}
      <div className="relative z-10 flex flex-col items-center gap-4 sm:gap-6 max-w-5xl mx-auto">
        {rows.map((rowItems, rowIndex) => (
          <div
            key={rowIndex}
            className="flex flex-row justify-center flex-wrap gap-3 sm:gap-6 items-center"
          >
            {rowItems.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -6, scale: 1.1 }}
                className="group relative flex flex-col items-center"
              >
                <div className="w-14 h-14 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-[#09031D]/45 border border-[#2A0E61]/70 group-hover:border-[#7042f8] shadow-[0_0_20px_rgba(42,14,97,0.35)] group-hover:shadow-[0_0_28px_rgba(112,66,248,0.55)] flex items-center justify-center backdrop-blur-[3px] transition-all duration-300">
                  <TechIcon icon={skill.icon} className="w-7 h-7 sm:w-10 sm:h-10 drop-shadow-[0_0_8px_rgba(255,255,255,0.18)]" />
                </div>
                <span className="mt-1.5 sm:mt-2 text-[10px] sm:text-[11px] font-medium text-gray-300 group-hover:text-white transition-colors">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>
        ))}
      </div>

      {/* Core Concepts Pill Row from Resume */}
      <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5 mt-10 max-w-4xl mx-auto">
        {coreConcepts.map((concept) => (
          <span
            key={concept}
            className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-[#09031D]/70 border border-[#7042f8]/40 text-purple-200 backdrop-blur-sm"
          >
            {concept}
          </span>
        ))}
      </div>
    </section>
  )
}

export default Skills
