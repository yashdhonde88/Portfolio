import { motion } from 'framer-motion'

const Button = ({ children, variant = 'primary', size = 'md', className = '', disabled = false, onClick, asChild = false, ...props }) => {
  const base =
    'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-bg-main disabled:opacity-50 disabled:pointer-events-none'

  const variants = {
    primary:
      'bg-accent-primary text-white hover:bg-indigo-600 hover:shadow-[0_0_25px_rgba(99,102,241,0.5)] focus:ring-accent-primary',
    secondary:
      'bg-transparent text-white border border-white/20 hover:bg-white/5 hover:border-white/40 focus:ring-white/20',
    ghost:
      'bg-transparent text-text-secondary hover:text-accent-primary hover:bg-white/5 focus:ring-accent-primary/20',
  }

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  }

  const Tag = asChild ? props.as || 'button' : 'button'

  return (
    <Tag
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={disabled}
      onClick={onClick}
      {...(asChild ? {} : { type: props.type || 'button' })}
      {...props}
    >
      <motion.span
        whileHover={{ scale: 1 }}
        whileTap={{ scale: 0.95 }}
      >
        {children}
      </motion.span>
    </Tag>
  )
}

Button.defaultProps = {
  type: 'button',
}

export default Button
