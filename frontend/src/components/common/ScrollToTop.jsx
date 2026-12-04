import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'

const ScrollToTop = () => {
  useEffect(() => {
    const handleScroll = () => {
      const btn = document.getElementById('scroll-to-top')
      if (!btn) return
      if (window.scrollY > 300) {
        btn.classList.remove('translate-y-[100px]', 'opacity-0')
        btn.classList.add('translate-y-0', 'opacity-100')
      } else {
        btn.classList.remove('translate-y-0', 'opacity-100')
        btn.classList.add('translate-y-[100px]', 'opacity-0')
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <motion.button
      id="scroll-to-top"
      onClick={scrollToTop}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="translate-y-[100px] opacity-0 transition-all duration-300 fixed bottom-6 right-6 z-50 w-11 h-11 rounded-full button-primary text-white flex items-center justify-center shadow-[0_0_20px_rgba(112,66,248,0.45)] focus:outline-none"
      aria-label="Scroll to top"
    >
      <ArrowUp className="w-5 h-5" />
    </motion.button>
  )
}

export default ScrollToTop
