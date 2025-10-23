import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add token to requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me')
};

// Production API
export const productionAPI = {
  getAll: (params) => api.get('/production', { params }),
  getOne: (id) => api.get(`/production/${id}`),
  create: (data) => api.post('/production', data),
  update: (id, data) => api.put(`/production/${id}`, data),
  delete: (id) => api.delete(`/production/${id}`),
  getStats: (params) => api.get('/production/stats/summary', { params })
};

// Matieres Premieres API
export const matieresAPI = {
  getAll: () => api.get('/matieres-premieres'),
  getOne: (id) => api.get(`/matieres-premieres/${id}`),
  create: (data) => api.post('/matieres-premieres', data),
  update: (id, data) => api.put(`/matieres-premieres/${id}`, data),
  delete: (id) => api.delete(`/matieres-premieres/${id}`),
  getAlerts: () => api.get('/matieres-premieres/alerts/stock'),
  updateStock: (id, data) => api.post(`/matieres-premieres/${id}/stock`, data)
};

// Arrets API
export const arretsAPI = {
  getAll: (params) => api.get('/arrets', { params }),
  getOne: (id) => api.get(`/arrets/${id}`),
  create: (data) => api.post('/arrets', data),
  update: (id, data) => api.put(`/arrets/${id}`, data),
  delete: (id) => api.delete(`/arrets/${id}`),
  getStats: (params) => api.get('/arrets/stats/summary', { params })
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get('/dashboard')
};

export default api;
