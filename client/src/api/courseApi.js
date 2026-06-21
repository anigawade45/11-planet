import api from '../lib/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

export const getCourses = () => api.get(API_ENDPOINTS.COURSES);

export const getCourseById = (id) => api.get(`${API_ENDPOINTS.COURSES}/${id}`);
