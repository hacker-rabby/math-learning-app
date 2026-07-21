import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_URL;

console.log("API_BASE_URL =", API_BASE_URL);

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  console.log("Request URL:", `${config.baseURL}${config.url}`);
  return config;
});

export const questionService = {
  getAll: () => api.get("/api/questions"),
  getById: (id) => api.get(`/api/questions/${id}`),
  getByCategory: (category) => api.get(`/api/questions/category/${category}`),
  create: (question) => api.post("/api/questions", question),
  update: (id, question) => api.put(`/api/questions/${id}`, question),
  remove: (id) => api.delete(`/api/questions/${id}`),
};

export const scoreService = {
  save: (score) => api.post("/api/scores", score),
  getAll: () => api.get("/api/scores"),
};

export default api;