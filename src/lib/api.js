import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';

// Criar instância do axios
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para adicionar token de autenticação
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

// Interceptor para tratar respostas
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error.response?.data || error.message);
  }
);

// Serviços de API
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
  getProfile: () => api.get('/auth/me'),
};

export const studentsAPI = {
  getAll: (params) => api.get('/students', { params }),
  getById: (id) => api.get(`/students/${id}`),
  import: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/students/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
};

export const questionsAPI = {
  getAll: (params) => api.get('/questions', { params }),
  getById: (id) => api.get(`/questions/${id}`),
  create: (questionData) => api.post('/questions', questionData),
  update: (id, questionData) => api.put(`/questions/${id}`, questionData),
  import: (file) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post('/questions/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
};

export const evaluationsAPI = {
  getAll: (params) => api.get('/evaluations', { params }),
  getById: (id) => api.get(`/evaluations/${id}`),
  create: (evaluationData) => api.post('/evaluations', evaluationData),
  update: (id, evaluationData) => api.put(`/evaluations/${id}`, evaluationData),
  delete: (id) => api.delete(`/evaluations/${id}`),
};

export const dashboardAPI = {
  getClassStats: (classId) => api.get(`/dashboards/class/${classId}`),
  getSchoolStats: (schoolId) => api.get(`/dashboards/school/${schoolId}`),
  getStudentStats: (studentId) => api.get(`/dashboards/student/${studentId}`),
  getSkillStats: (skillCode) => api.get(`/dashboards/skill/${skillCode}`),
};

export const rankingsAPI = {
  getClassRanking: (classId) => api.get(`/rankings/class/${classId}`),
  getSchoolRanking: (schoolId) => api.get(`/rankings/school/${schoolId}`),
  getNetworkRanking: () => api.get('/rankings/network'),
  getSubjectRanking: (subject) => api.get(`/rankings/subject/${subject}`),
};

export default api;

