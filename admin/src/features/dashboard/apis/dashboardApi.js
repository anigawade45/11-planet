import adminApi from '@/lib/adminApi';

/**
 * Fetch platform metrics and statistics
 */
export const getStats = () => adminApi.get('/admin/stats');

/**
 * Fetch list of courses
 */
export const getCourses = () => adminApi.get('/admin/courses');

/**
 * Fetch list of internships
 */
export const getInternships = () => adminApi.get('/admin/internships');
