import { motion } from 'framer-motion'

const SectionTitle = ({ title, description, className = '' }) => {
  return (
    <div className={`section-title ${className}`}>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight"
      >
        {title}
      </motion.h2>
      {description && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-text-secondary text-lg max-w-2xl mx-auto"
        >
          {description}
        </motion.p>
      )}
    </div>
  )
}

export default SectionTitle
