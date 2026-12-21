import http from '../api/http.js'

export async function register(credentials) {
  const response = await http.post('/auth/register', credentials)
  return response.data.data
}

export async function login(credentials) {
  const response = await http.post('/auth/login', credentials)
  return response.data.data
}

export async function getCurrentUser(config) {
  const response = await http.get('/auth/me', config)
  return response.data.data.user
}
