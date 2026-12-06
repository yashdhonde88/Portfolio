import { lazy, Suspense, useEffect, useState } from 'react'
import Navbar from '@/components/layout/Navbar'
import StarCanvas from '@/components/background/StarCanvas'
import Hero from '@/sections/Hero'
import { fetchPortfolioData, starProjectBySlug } from '@/services/portfolioService'
import { fallbackProjects } from '@/data/projects'
import { fallbackSkills } from '@/data/skills'
import { fallbackExperience } from '@/data/experience'

const About = lazy(() => import('@/sections/About'))
const Skills = lazy(() => import('@/sections/Skills'))
const Projects = lazy(() => import('@/sections/Projects'))
const Experience = lazy(() => import('@/sections/Experience'))
const Education = lazy(() => import('@/sections/Education'))
const Contact = lazy(() => import('@/sections/Contact'))
const Footer = lazy(() => import('@/components/layout/Footer'))
const ScrollToTop = lazy(() => import('@/components/common/ScrollToTop'))

const dedupeBy = (items, getKey) => {
  const seen = new Set()
  return items.filter((item) => {
    const key = String(getKey(item) || '').toLowerCase().trim()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const Home = () => {
  const [projects, setProjects] = useState(fallbackProjects)
  const [skills, setSkills] = useState(fallbackSkills)
  const [experience, setExperience] = useState(fallbackExperience)
  const [dataSource, setDataSource] = useState('fallback')

  useEffect(() => {
    let mounted = true

    const loadPortfolio = async () => {
      try {
        const data = await fetchPortfolioData()
        if (!mounted || !data) return
        if (Array.isArray(data.projects) && data.projects.length) {
          setProjects(dedupeBy(data.projects, (p) => p.slug || p.name))
        }
        if (Array.isArray(data.skills) && data.skills.length) {
          setSkills(dedupeBy(data.skills, (s) => s.name))
        }
        if (Array.isArray(data.experience) && data.experience.length) {
          setExperience(dedupeBy(data.experience, (e) => e.title))
        }
        if (data.source) setDataSource(data.source)
      } catch {
        // Keep instant fallback data when backend isn't running
      }
    }

    loadPortfolio()
    return () => {
      mounted = false
    }
  }, [])

  const handleStarProject = async (slug) => {
    try {
      const updated = await starProjectBySlug(slug)
      if (updated) {
        setProjects((prev) =>
          prev.map((p) => (p.slug === slug ? { ...p, stars: updated.stars } : p)),
        )
        return
      }
    } catch {
      // Optimistic local increment if backend is unreachable
    }

    setProjects((prev) =>
      prev.map((p) => (p.slug === slug ? { ...p, stars: (p.stars ?? 0) + 1 } : p)),
    )
  }

  return (
    <div className="relative min-h-screen bg-[#030014] text-white overflow-x-hidden">
      <StarCanvas />
      <Navbar />
      <main className="relative z-10 flex flex-col">
        <Hero />
        <Suspense fallback={null}>
          <About />
          <Skills skills={skills} />
          <Projects
            projects={projects}
            dataSource={dataSource}
            onStarProject={handleStarProject}
          />
          <Experience experience={experience} />
          <Education />
          <Contact />
        </Suspense>
      </main>
      <Suspense fallback={null}>
        <Footer />
        <ScrollToTop />
      </Suspense>
    </div>
  )
}

export default Home
