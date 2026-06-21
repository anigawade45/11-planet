import api from '../lib/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

export const getProjects = (params = {}) => api.get(API_ENDPOINTS.PROJECTS, { params });

export const getProjectById = (id) => api.get(`${API_ENDPOINTS.PROJECTS}/${id}`);

export const submitCustomProjectInquiry = (formData, config = {}) =>
  api.post('/custom-projects/inquiry', formData, config);

export const submitResearchInquiry = (formData, config = {}) =>
  api.post('/research/inquiry', formData, config);
