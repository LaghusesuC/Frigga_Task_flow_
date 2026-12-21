import axios from 'axios'

export const TOKEN_KEY = 'taskflow.auth.token'
const unauthorizedEvent = 'taskflow:unauthorized'

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

http.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

http.interceptors.response.use(
  (response) => response,
  (error) => {
    const requestUrl = error.config?.url || ''

    if (
      error.response?.status === 401 &&
      !requestUrl.includes('/auth/login') &&
      !requestUrl.includes('/auth/register')
    ) {
      localStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event(unauthorizedEvent))
    }

    return Promise.reject(error)
  },
)

export default http
