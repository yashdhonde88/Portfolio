import { useState } from 'react'
import { motion } from 'framer-motion'
import { Database } from 'lucide-react'
import ProjectCard from '@/components/cards/ProjectCard'

const Projects = ({ projects = [], dataSource = 'fallback', onStarProject }) => {
  const [activeCategory, setActiveCategory] = useState('All')
  const [starringSlug, setStarringSlug] = useState(null)

  const categories = ['All', ...new Set(projects.map((p) => p.category))]

  const filteredProjects =
    activeCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === activeCategory)

  const handleStar = async (slug) => {
    if (!onStarProject) return
    setStarringSlug(slug)
    try {
      await onStarProject(slug)
    } finally {
      setStarringSlug(null)
    }
  }

  return (
    <section
      id="projects"
      className="relative z-20 flex flex-col items-center justify-center py-24 px-6 sm:px-10 max-w-7xl mx-auto"
    >
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl sm:text-[40px] font-semibold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 pb-4 text-center"
      >
        My Projects
      </motion.h2>

      <p className="text-gray-400 text-sm sm:text-base text-center max-w-2xl mb-8">
        Full-stack MERN applications, interactive frontend clones, and real-world software builds.
      </p>

      {/* Category Filter + MERN DB Indicator */}
      <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs sm:text-sm font-medium transition-all ${
              activeCategory === cat
                ? 'button-primary text-white'
                : 'bg-[#09031D]/80 border border-[#2A0E61] text-gray-400 hover:text-white hover:border-[#7042f8]/60'
            }`}
          >
            {cat}
          </button>
        ))}

        <span
          title="Backend data source"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium bg-[#09031D]/90 border border-[#2A0E61] text-gray-300"
        >
          <Database className="w-3 h-3 text-cyan-400" />
          {dataSource === 'mongodb' ? 'Live MongoDB' : 'Local Seed'}
        </span>
      </div>

      {/* Projects Grid */}
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-6">
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.slug || project.name}
            project={project}
            onStar={handleStar}
            starring={starringSlug === project.slug}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
