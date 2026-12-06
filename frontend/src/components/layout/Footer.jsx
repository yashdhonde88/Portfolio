import { Github, Linkedin, Mail, Code2, Sparkles } from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-20 w-full bg-transparent text-gray-200 border-t border-[#2A0E61]/70 pt-7 pb-6 sm:pt-12 sm:pb-8 px-4 sm:px-6">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center">
        {/* Compact 2-col + inline About on mobile, 3-col Space Portfolio layout on sm+ */}
        <div className="w-full grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-5 sm:gap-8 mb-6 sm:mb-10 text-center sm:text-left">
          <div className="flex flex-col items-center sm:items-start">
            <div className="font-bold text-sm sm:text-[16px] text-white mb-1.5 sm:mb-3">
              Community
            </div>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center my-1 sm:my-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-[#b49bff]" />
              <span>GitHub</span>
            </a>
            <a
              href="#projects"
              className="flex flex-row items-center my-1 sm:my-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Code2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-cyan-400" />
              <span>Open Source</span>
            </a>
          </div>

          <div className="flex flex-col items-center sm:items-start">
            <div className="font-bold text-sm sm:text-[16px] text-white mb-1.5 sm:mb-3">
              Social Media
            </div>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center my-1 sm:my-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-[#b49bff]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center my-1 sm:my-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-cyan-400" />
              <span>Developer Profile</span>
            </a>
          </div>

          <div className="col-span-2 sm:col-span-1 flex flex-col items-center sm:items-start">
            <div className="font-bold text-sm sm:text-[16px] text-white mb-1.5 sm:mb-3">
              About
            </div>
            <div className="flex flex-row flex-wrap justify-center gap-x-4 gap-y-1 sm:flex-col sm:items-start sm:gap-0">
              <a
                href="#about"
                className="flex flex-row items-center my-1 sm:my-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
              >
                <span>Learning about me</span>
              </a>
              <a
                href="#skills"
                className="flex flex-row items-center my-1 sm:my-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
              >
                <span>MERN Tech Stack</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex flex-row items-center my-1 sm:my-2 text-xs sm:text-sm text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2 text-[#b49bff]" />
                <span>{personalInfo.email}</span>
              </a>
            </div>
          </div>
        </div>

        <div className="text-[11px] sm:text-sm text-center text-gray-400 border-t border-[#2A0E61]/50 pt-4 sm:pt-6 w-full">
          &copy; {year} {personalInfo.name}. Built with MERN Stack &amp; Cosmic Space Theme.
        </div>
      </div>
    </footer>
  )
}

export default Footer
