import api from '../lib/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

export const getCourses = () => api.get(API_ENDPOINTS.COURSES);

export const getCourseById = (id) => api.get(`${API_ENDPOINTS.COURSES}/${id}`);

export const enrollInCourse = (courseId, userData) => api.post('/course-enrollments', { courseId, ...userData });

export const getMyEnrollments = () => api.get('/course-enrollments/my');

