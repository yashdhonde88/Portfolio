import { motion } from 'framer-motion'

const ExperienceCard = ({ item }) => {
  return (
    <motion.div
      whileHover={{ x: 10 }}
      className="glass-card p-6 rounded-xl border-l-4 border-accent-primary relative"
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 w-2 h-2 rounded-full bg-accent-primary mt-2 shadow-[0_0_10px_rgba(99,102,241,0.6)]" />
        <div className="flex-1">
          <div className="flex flex-wrap items-start gap-2 mb-2">
            <span className="text-accent-primary font-bold text-sm">{item.title}</span>
            <span className="text-text-secondary text-xs bg-white/5 px-2 py-0.5 rounded">{item.duration}</span>
            {item.type && (
              <span className="text-xs font-medium text-accent-cyan bg-accent-cyan/10 px-2 py-0.5 rounded">{item.type}</span>
            )}
          </div>
          <h4 className="text-white font-semibold mb-1">{item.company}</h4>
          <p className="text-text-secondary text-sm leading-relaxed mb-4">{item.description}</p>
          {item.responsibilities && item.responsibilities.length > 0 && (
            <ul className="list-disc list-inside text-text-secondary text-sm space-y-1">
              {item.responsibilities.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default ExperienceCard
