import { Github, Linkedin, Mail, Code2, Sparkles } from 'lucide-react'
import { personalInfo } from '@/data/personalInfo'

const Footer = () => {
  const year = new Date().getFullYear()

  return (
    <footer className="relative z-20 w-full bg-transparent text-gray-200 border-t border-[#2A0E61]/70 pt-12 pb-8 px-6">
      <div className="w-full max-w-6xl mx-auto flex flex-col items-center justify-center">
        {/* Exact 3-column Space Portfolio Footer layout */}
        <div className="w-full flex flex-row items-start justify-around flex-wrap gap-8 mb-10">
          <div className="min-w-[180px] flex flex-col items-center sm:items-start">
            <div className="font-bold text-[16px] text-white mb-3">Community</div>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center my-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Github className="w-4 h-4 mr-2 text-[#b49bff]" />
              <span>GitHub</span>
            </a>
            <a
              href="#projects"
              className="flex flex-row items-center my-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Code2 className="w-4 h-4 mr-2 text-cyan-400" />
              <span>Open Source</span>
            </a>
          </div>

          <div className="min-w-[180px] flex flex-col items-center sm:items-start">
            <div className="font-bold text-[16px] text-white mb-3">Social Media</div>
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center my-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4 mr-2 text-[#b49bff]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-row items-center my-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Sparkles className="w-4 h-4 mr-2 text-cyan-400" />
              <span>Developer Profile</span>
            </a>
          </div>

          <div className="min-w-[180px] flex flex-col items-center sm:items-start">
            <div className="font-bold text-[16px] text-white mb-3">About</div>
            <a
              href="#about"
              className="flex flex-row items-center my-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <span>Learning about me</span>
            </a>
            <a
              href="#skills"
              className="flex flex-row items-center my-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <span>MERN Tech Stack</span>
            </a>
            <a
              href={`mailto:${personalInfo.email}`}
              className="flex flex-row items-center my-2 text-sm text-gray-400 hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4 mr-2 text-[#b49bff]" />
              <span>{personalInfo.email}</span>
            </a>
          </div>
        </div>

        <div className="text-xs sm:text-sm text-center text-gray-400 border-t border-[#2A0E61]/50 pt-6 w-full">
          &copy; {year} {personalInfo.name}. Built with MERN Stack &amp; Cosmic Space Theme.
        </div>
      </div>
    </footer>
  )
}

export default Footer
