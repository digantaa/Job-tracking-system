import axios from 'axios';


export const API = axios.create({ baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api' });


export const listApplications = (params = {}) => API.get('/applications', { params }).then(r => r.data);
export const createApplication = (data) => API.post('/applications', data).then(r => r.data);
export const updateApplication = (id, data) => API.patch(`/applications/${id}`, data).then(r => r.data);


export const getAnalytics = () => API.get('/analytics').then(r => r.data);