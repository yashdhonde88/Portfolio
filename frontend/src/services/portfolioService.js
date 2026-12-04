import axios from 'axios'

const ENV_API_URL = (import.meta.env.VITE_API_URL || '').trim().replace(/\/+$/, '')
const isLocalEnvUrl = /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/i.test(ENV_API_URL)

// In Vite dev, prefer relative /api so Vite's proxy handles requests without CORS issues
const API_BASE_URL =
  import.meta.env.DEV && (!ENV_API_URL || isLocalEnvUrl)
    ? ''
    : ENV_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 45000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      if (import.meta.env.DEV) {
        return Promise.reject(
          new Error(
            'Cannot connect to the backend server (port 5000). Run "npm run dev" from the root folder so both frontend and backend servers are running.',
          ),
        )
      }

      const target = API_BASE_URL || window.location.origin
      return Promise.reject(
        new Error(
          `Unable to reach API server (${target}). Verify VITE_API_URL is set on Vercel (and redeployed), Render backend is awake, and CORS CLIENT_URL matches your Vercel URL.`,
        ),
      )
    }

    const message = error.response?.data?.message || error.message || 'An unexpected error occurred.'
    return Promise.reject(new Error(message))
  },
)

export const fetchPortfolioData = async () => {
  const response = await api.get('/api/portfolio')
  return response.data?.data
}

export const starProjectBySlug = async (slug) => {
  const response = await api.post(`/api/projects/${slug}/star`)
  return response.data?.data
}

export const checkServerHealth = async () => {
  const response = await api.get('/api/health')
  return response.data
}

export const submitContact = async (payload) => {
  const response = await api.post('/api/contact', payload)
  return response.data
}

export default {
  fetchPortfolioData,
  starProjectBySlug,
  checkServerHealth,
  submitContact,
}
