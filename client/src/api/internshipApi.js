import api from '../lib/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

export const getInternships = (params = {}) => api.get(API_ENDPOINTS.INTERNSHIPS, { params });

export const getInternshipById = (id) => api.get(`${API_ENDPOINTS.INTERNSHIPS}/${id}`);

export const applyForInternship = (data) => api.post(API_ENDPOINTS.APPLICATIONS, data);

export const getMyApplications = () => api.get(`${API_ENDPOINTS.APPLICATIONS}/my`);

