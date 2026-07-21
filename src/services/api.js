import axios from 'axios'

// Point this at my Spring Boot backend.
const API_BASE_URL = import.meta.env.VITE_API_URL

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
})

export const questionService = {
  getAll: () => api.get('/questions'),
  getById: (id) => api.get(`/questions/${id}`),
  getByCategory: (category) => api.get(`/questions/category/${category}`),
  create: (question) => api.post('/questions', question),
  update: (id, question) => api.put(`/questions/${id}`, question),
  remove: (id) => api.delete(`/questions/${id}`),
}

export const scoreService = {
  save: (score) => api.post('/scores', score),
  getAll: () => api.get('/scores'),
}

export default api
