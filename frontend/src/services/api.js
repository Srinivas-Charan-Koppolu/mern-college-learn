
import axios from 'axios';

// Central API configuration
const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL ||
        'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;

// Student APIs
export const studentAPI = {
    getAll: (params = {}) => api.get('/students', { params }),
    getById: (id) => api.get(`/students/${id}`),
    create: (data) => api.post('/students', data),
    update: (id, data) => api.put(`/students/${id}`, data),
    delete: (id) => api.delete(`/students/${id}`),
    assignMentor: (id, facultyId) =>
        api.put(`/students/${id}/mentor`, { facultyId }),
    removeMentor: (id) => api.delete(`/students/${id}/mentor`)
};

// Faculty APIs
export const facultyAPI = {
    getAll: (params = {}) => api.get('/faculty', { params }),
    getById: (id) => api.get(`/faculty/${id}`),
    create: (data) => api.post('/faculty', data),
    update: (id, data) => api.put(`/faculty/${id}`, data),
    delete: (id) => api.delete(`/faculty/${id}`),
    getStudents: (id) => api.get(`/faculty/${id}/students`)
};

// Dashboard APIs
export const dashboardAPI = {
    getStats: () => api.get('/dashboard/stats')
};
