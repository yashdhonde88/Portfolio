import { Router } from 'express'
import {
  getPortfolioData,
  getProjects,
  starProject,
  getSkills,
  getExperience,
} from '../controllers/portfolioController.js'

const router = Router()

router.get('/portfolio', getPortfolioData)
router.get('/projects', getProjects)
router.post('/projects/:slug/star', starProject)
router.get('/skills', getSkills)
router.get('/experience', getExperience)

export default router
