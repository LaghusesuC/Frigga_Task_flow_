import http from '../api/http.js'

export async function getTasks(config) {
  const response = await http.get('/tasks', config)
  return response.data.data.tasks
}

export async function getTask(id, config) {
  const response = await http.get(`/tasks/${id}`, config)
  return response.data.data.task
}

export async function createTask(task) {
  const response = await http.post('/tasks', task)
  return response.data.data.task
}

export async function updateTask(id, task) {
  const response = await http.put(`/tasks/${id}`, task)
  return response.data.data.task
}

export async function deleteTask(id) {
  const response = await http.delete(`/tasks/${id}`)
  return response.data.data.task
}
