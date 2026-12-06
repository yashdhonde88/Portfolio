import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Github, Linkedin, Mail } from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'

const NAV_LINKS = [
  { name: 'About me', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
]

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)

  const handleNavClick = (e, href) => {
    e.preventDefault()
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  return (
    <header className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001417] backdrop-blur-md z-50 px-4 sm:px-10">
      <div className="w-full h-full max-w-7xl mx-auto flex flex-row items-center justify-between gap-2">
        {/* Left Logo */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="h-auto w-auto flex flex-row items-center group shrink-0"
        >
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-[#7042f8] via-[#b49bff] to-cyan-400 p-[1.5px] shadow-[0_0_18px_rgba(112,66,248,0.6)] group-hover:scale-105 transition-transform">
            <div className="w-full h-full rounded-full bg-[#030014] flex items-center justify-center">
              <span className="text-xs font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-300 to-cyan-300">
                YD
              </span>
            </div>
          </div>
          <span className="font-bold ml-2.5 text-sm sm:text-base text-gray-200 tracking-tight group-hover:text-white transition-colors">
            Yash Dhonde
          </span>
        </a>

        {/* Center Glass Pill Navigation (Desktop) */}
        <nav className="hidden md:flex items-center justify-between gap-5 lg:gap-7 h-auto border border-[#7042f861] bg-[#0300145e] px-[22px] py-[9px] rounded-full text-gray-200">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className="cursor-pointer text-sm font-medium text-gray-200 hover:text-[#b49bff] transition-colors whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Right Social Icons + Mobile Toggle */}
        <div className="flex flex-row items-center gap-2.5 sm:gap-3 shrink-0">
          <div className="hidden sm:flex flex-row gap-3 items-center">
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="w-9 h-9 rounded-full border border-[#7042f861] bg-[#0300145e] flex items-center justify-center text-gray-300 hover:text-white hover:border-[#b49bff] hover:shadow-[0_0_14px_rgba(112,66,248,0.5)] transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="w-9 h-9 rounded-full border border-[#7042f861] bg-[#0300145e] flex items-center justify-center text-gray-300 hover:text-white hover:border-[#b49bff] hover:shadow-[0_0_14px_rgba(112,66,248,0.5)] transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              aria-label="Contact"
              className="w-9 h-9 rounded-full border border-[#7042f861] bg-[#0300145e] flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-400 hover:shadow-[0_0_14px_rgba(34,211,238,0.45)] transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            aria-expanded={isOpen}
            className="md:hidden w-9 h-9 rounded-lg border border-[#7042f861] bg-[#03001485] flex items-center justify-center text-gray-200 hover:text-white"
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-[65px] inset-x-0 bg-[#030014]/95 backdrop-blur-xl border-b border-[#2A0E61] px-5 py-4 shadow-2xl shadow-[#2A0E61]/50"
          >
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="py-2.5 px-3 rounded-lg text-gray-200 hover:text-white hover:bg-[#7042f8]/15 transition-colors text-sm font-medium"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center justify-between pt-3 mt-2 border-t border-[#2A0E61]">
                <div className="flex items-center gap-4">
                  <a
                    href={personalInfo.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-300 hover:text-white flex items-center gap-1.5"
                  >
                    <Github className="w-4 h-4 text-[#b49bff]" /> GitHub
                  </a>
                  <a
                    href={personalInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-gray-300 hover:text-white flex items-center gap-1.5"
                  >
                    <Linkedin className="w-4 h-4 text-cyan-400" /> LinkedIn
                  </a>
                </div>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="text-xs text-gray-300 hover:text-white flex items-center gap-1.5"
                >
                  <Mail className="w-4 h-4 text-[#b49bff]" /> Email
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
