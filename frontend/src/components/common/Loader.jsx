import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

const Loader = ({ message = 'Loading...', className = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={`flex flex-col items-center justify-center gap-3 py-10 ${className}`}
    >
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
        className="w-8 h-8 border-2 border-white/20 border-t-accent-primary rounded-full"
      >
        <Loader2 className="w-5 h-5 text-accent-primary" />
      </motion.div>
      <p className="text-text-secondary text-sm">{message}</p>
    </motion.div>
  )
}

export default Loader
