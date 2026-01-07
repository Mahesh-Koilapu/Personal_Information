import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authService = {
  register: (username, email, password) =>
    apiClient.post('/auth/register', { username, email, password }),
  login: (email, password) =>
    apiClient.post('/auth/login', { email, password }),
};

export const recordService = {
  createRecord: (type, data) =>
    apiClient.post('/records', { type, data }),
  getRecords: () =>
    apiClient.get('/records'),
  getRecordById: (id) =>
    apiClient.get(`/records/${id}`),
  updateRecord: (id, data) =>
    apiClient.put(`/records/${id}`, { data }),
  deleteRecord: (id) =>
    apiClient.delete(`/records/${id}`),
  uploadDocument: (id, file) => {
    const formData = new FormData();
    formData.append('document', file);
    return apiClient.post(`/records/${id}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};

export default apiClient;
