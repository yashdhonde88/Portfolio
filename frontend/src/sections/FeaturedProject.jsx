import { motion } from 'framer-motion'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { projects } from '@/data/projects'
import ProjectCard from '@/components/cards/ProjectCard'
import { ExternalLink, Code, Monitor } from 'lucide-react'

const FeaturedProject = () => {
  const { register, isVisible } = useScrollAnimation({ threshold: 0.15 })
  const featured = projects.find((p) => p.featured)

  if (!featured) return null

  return (
    <section id="featured-project" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-mesh opacity-30 pointer-events-none" />
      <div className="section-container relative z-10">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight"
          >
            Featured Project
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-text-secondary text-lg max-w-2xl mx-auto"
          >
            A showcase of my featured work.
          </motion.p>
        </div>

        <motion.div
          ref={register}
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: isVisible() ? 1 : 0,
            y: isVisible() ? 0 : 30,
          }}
          transition={{ duration: 0.6 }}
          className="glass-card rounded-2xl overflow-hidden border border-white/5 flex flex-col lg:flex-row"
        >
          <div className="lg:w-2/5 relative h-64 lg:h-auto">
            <img
              src={featured.image}
              alt={`${featured.name} screenshot`}
              className="w-full h-full object-cover opacity-70 group-hover:opacity-90 transition-opacity duration-500"
              loading="lazy"
              onError={(e) => {
                e.target.src = 'data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22600%22 height=%22400%22 viewBox=%220 0 600 400%22><rect width=%22600%22 height=%22400%22 fill=%22%23080D20%22/><text x=%2250%22 y=%2250%22 fill=%22%236366F1%22 font-size=%2224%22 text-anchor=%22middle%22 dominant-baseline=%22middle%22>Featured Project</text></svg>'
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-bg-main/90 via-transparent to-transparent" />
          </div>
          <div className="p-8 lg:p-12 flex flex-col justify-center lg:justify-start">
            <div className="flex items-center gap-2 mb-4">
              <Code className="w-5 h-5 text-accent-primary" />
              <span className="text-xs font-bold tracking-wider text-accent-primary uppercase">Featured</span>
            </div>
            <motion.h3
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-3xl font-bold text-white mb-4 tracking-tight"
            >
              {featured.name}
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-text-secondary text-lg leading-relaxed mb-8 max-w-lg"
            >
              {featured.description}
            </motion.p>
            <div className="flex flex-wrap gap-2 mb-8">
              {featured.technologies.map((tech) => (
                <span key={tech} className="px-3 py-1.5 rounded-full bg-white/5 text-xs font-medium text-accent-primary border border-accent-primary/30">
                  {tech}
                </span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href={featured.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg border border-white/10 text-white font-medium hover:bg-white/5 transition-colors group"
              >
                <Monitor className="w-4 h-4 group-hover:text-accent-primary transition-colors" /> GitHub Repo
              </a>
              {featured.demo && featured.demo !== '#' && (
                <a
                  href={featured.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-accent-primary text-white font-medium hover:bg-indigo-600 transition-colors shadow-[0_0_20px_rgba(99,102,241,0.4)] group"
                >
                  <ExternalLink className="w-4 h-4 group-hover:text-accent-secondary transition-colors" /> Live Demo
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default FeaturedProject
