import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor para agregar token si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const authApi = {
  login: (email: string, password: string) => 
    api.post('/auth/login', { email, password }),
};

// Dashboard endpoints
export const dashboardApi = {
  getDashboard: (userId: string) => 
    api.get(`/dashboard/${userId}`),
};

// Clases endpoints
export const clasesApi = {
  getClase: (claseId: string, userId: string) => 
    api.get(`/clases/${claseId}`, { params: { user_id: userId } }),
};

// Actividades endpoints
export const actividadesApi = {
  getActividad: (actividadId: string) => 
    api.get(`/actividades/${actividadId}`),
};

// Respuestas endpoints
export const respuestasApi = {
  submitRespuesta: (formData: FormData) => 
    api.post('/respuestas/submit', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
};

// Resultados endpoints
export const resultadosApi = {
  getResultados: (actividadId: string, userId: string) => 
    api.get(`/resultados/${actividadId}`, { params: { user_id: userId } }),
};
