import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 6000,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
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
