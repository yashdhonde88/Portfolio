import { motion } from 'framer-motion'
import { ExternalLink, Github, Star } from 'lucide-react'

const ProjectCard = ({ project, onStar, starring }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45 }}
      whileHover={{ y: -6 }}
      className="group relative overflow-hidden rounded-xl shadow-lg border border-[#2A0E61] bg-[#030014]/85 hover:border-[#7042f8]/80 hover:shadow-[0_0_30px_rgba(112,66,248,0.25)] transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        {/* Project Preview Visual */}
        <div className="relative h-52 w-full overflow-hidden border-b border-[#2A0E61]/70 bg-[#07021c]">
          <img
            src={project.image}
            alt={project.name}
            width="800"
            height="480"
            decoding="async"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent opacity-70" />

          <div className="absolute top-3 left-3 flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#030014]/85 border border-[#7042f8]/60 text-[#b49bff] backdrop-blur-md">
              {project.category}
            </span>
            {project.featured && (
              <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-cyan-500/15 border border-cyan-400/50 text-cyan-300 backdrop-blur-md">
                Featured
              </span>
            )}
          </div>
        </div>

        {/* Card Content */}
        <div className="p-5">
          <h3 className="text-xl font-semibold text-white group-hover:text-[#b49bff] transition-colors">
            {project.name}
          </h3>
          <p className="mt-2 text-sm text-gray-400 leading-relaxed line-clamp-3">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 mt-4">
            {project.technologies?.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-[#09031D] border border-[#2A0E61] text-purple-200"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="px-5 pb-5 pt-2 flex items-center justify-between gap-3 border-t border-[#2A0E61]/50 mt-2">
        <div className="flex items-center gap-2">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09031D] border border-[#2A0E61] hover:border-[#7042f8] text-xs font-medium text-gray-200 hover:text-white transition-colors"
          >
            <Github className="w-3.5 h-3.5" /> Code
          </a>
          {project.demo && project.demo !== '#' && (
            <a
              href={project.demo}
              target={project.demo.startsWith('http') ? '_blank' : undefined}
              rel={project.demo.startsWith('http') ? 'noopener noreferrer' : undefined}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg button-primary text-xs font-medium text-white"
            >
              <ExternalLink className="w-3.5 h-3.5" /> Preview
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => onStar?.(project.slug)}
          disabled={starring}
          aria-label={`Star ${project.name}`}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#09031D] border border-[#2A0E61] hover:border-amber-400/60 text-xs font-medium text-gray-300 hover:text-amber-300 transition-colors disabled:opacity-60"
        >
          <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400/30" />
          <span>{project.stars ?? 0}</span>
        </button>
      </div>
    </motion.div>
  )
}

export default ProjectCard
