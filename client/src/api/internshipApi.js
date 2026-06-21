import api from '../lib/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

export const getInternships = () => api.get(API_ENDPOINTS.INTERNSHIPS);

export const getInternshipById = (id) => api.get(`${API_ENDPOINTS.INTERNSHIPS}/${id}`);
