import Project from '../models/Project.js'
import Skill from '../models/Skill.js'
import Experience from '../models/Experience.js'
import { isDBConnected } from '../config/db.js'
import { seedProjects, seedSkills, seedExperience } from '../data/seedData.js'
import sendResponse from '../utils/sendResponse.js'

// In-memory fallback store so starring works smoothly even if MongoDB is offline
const memoryProjects = seedProjects.map((item) => ({ ...item }))

const dedupeByKey = (items, getKey) => {
  const seen = new Set()
  return items.filter((item) => {
    const key = String(getKey(item) || '').toLowerCase().trim()
    if (!key || seen.has(key)) return false
    seen.add(key)
    return true
  })
}

const removeDuplicateDocs = async (Model, field) => {
  const docs = await Model.find().sort({ _id: 1 }).lean()
  const seen = new Set()
  const duplicateIds = []

  for (const doc of docs) {
    const key = String(doc[field] || '').toLowerCase().trim()
    if (!key) continue
    if (seen.has(key)) {
      duplicateIds.push(doc._id)
    } else {
      seen.add(key)
    }
  }

  if (duplicateIds.length > 0) {
    await Model.deleteMany({ _id: { $in: duplicateIds } })
    console.log(`Removed ${duplicateIds.length} duplicate document(s) from ${Model.modelName}`)
  }
}

export const seedDatabase = async () => {
  if (!isDBConnected()) return

  try {
    // Clean any duplicates from earlier runs
    await Promise.all([
      removeDuplicateDocs(Project, 'slug'),
      removeDuplicateDocs(Skill, 'name'),
      removeDuplicateDocs(Experience, 'title'),
    ])

    // Prune obsolete items no longer in resume-aligned seed data
    await Promise.all([
      Project.deleteMany({ slug: { $nin: seedProjects.map((p) => p.slug) } }),
      Skill.deleteMany({ name: { $nin: seedSkills.map((s) => s.name) } }),
      Experience.deleteMany({ title: { $nin: seedExperience.map((e) => e.title) } }),
    ])

    // Idempotent upserts (preserving existing star counts on projects)
    await Promise.all([
      Project.bulkWrite(
        seedProjects.map(({ stars, ...rest }) => ({
          updateOne: {
            filter: { slug: rest.slug },
            update: { $set: rest, $setOnInsert: { stars } },
            upsert: true,
          },
        })),
      ),
      Skill.bulkWrite(
        seedSkills.map((item) => ({
          updateOne: {
            filter: { name: item.name },
            update: { $set: item },
            upsert: true,
          },
        })),
      ),
      Experience.bulkWrite(
        seedExperience.map((item) => ({
          updateOne: {
            filter: { title: item.title },
            update: { $set: item },
            upsert: true,
          },
        })),
      ),
    ])
  } catch (error) {
    console.warn(`Database seed warning: ${error.message}`)
  }
}

export const getPortfolioData = async (req, res, next) => {
  try {
    if (isDBConnected()) {
      const [rawProjects, rawSkills, rawExperience] = await Promise.all([
        Project.find().sort({ order: 1 }).lean(),
        Skill.find().sort({ row: 1, order: 1 }).lean(),
        Experience.find().sort({ order: 1 }).lean(),
      ])

      const projects = dedupeByKey(rawProjects, (p) => p.slug || p.name)
      const skills = dedupeByKey(rawSkills, (s) => s.name)
      const experience = dedupeByKey(rawExperience, (e) => e.title)

      return sendResponse(res, 200, true, 'Portfolio data loaded from MongoDB', {
        projects: projects.length ? projects : memoryProjects,
        skills: skills.length ? skills : seedSkills,
        experience: experience.length ? experience : seedExperience,
        source: 'mongodb',
      })
    }

    return sendResponse(res, 200, true, 'Portfolio data loaded from fallback store', {
      projects: memoryProjects,
      skills: seedSkills,
      experience: seedExperience,
      source: 'fallback',
    })
  } catch (error) {
    next(error)
  }
}

export const getProjects = async (req, res, next) => {
  try {
    const rawProjects = isDBConnected()
      ? await Project.find().sort({ order: 1 }).lean()
      : memoryProjects

    const projects = dedupeByKey(rawProjects, (p) => p.slug || p.name)
    return sendResponse(res, 200, true, 'Projects retrieved', projects.length ? projects : memoryProjects)
  } catch (error) {
    next(error)
  }
}

export const starProject = async (req, res, next) => {
  try {
    const { slug } = req.params

    if (isDBConnected()) {
      const updated = await Project.findOneAndUpdate(
        { slug },
        { $inc: { stars: 1 } },
        { new: true },
      ).lean()

      if (!updated) {
        return sendResponse(res, 404, false, 'Project not found')
      }

      return sendResponse(res, 200, true, 'Project starred in MongoDB', updated)
    }

    const target = memoryProjects.find((p) => p.slug === slug)
    if (!target) {
      return sendResponse(res, 404, false, 'Project not found')
    }
    target.stars += 1
    return sendResponse(res, 200, true, 'Project starred', target)
  } catch (error) {
    next(error)
  }
}

export const getSkills = async (req, res, next) => {
  try {
    const rawSkills = isDBConnected()
      ? await Skill.find().sort({ row: 1, order: 1 }).lean()
      : seedSkills

    const skills = dedupeByKey(rawSkills, (s) => s.name)
    return sendResponse(res, 200, true, 'Skills retrieved', skills.length ? skills : seedSkills)
  } catch (error) {
    next(error)
  }
}

export const getExperience = async (req, res, next) => {
  try {
    const rawExperience = isDBConnected()
      ? await Experience.find().sort({ order: 1 }).lean()
      : seedExperience

    const experience = dedupeByKey(rawExperience, (e) => e.title)
    return sendResponse(res, 200, true, 'Experience retrieved', experience.length ? experience : seedExperience)
  } catch (error) {
    next(error)
  }
}
