import adminApi from '@/lib/adminApi';

/**
 * Fetch all courses
 */
export const getCourses = () => adminApi.get('/admin/courses');

/**
 * Update publish status of a course (e.g. Published, Draft)
 */
export const updateCourseStatus = (id, status) => 
  adminApi.patch(`/admin/courses/${id}/status`, { status });

/**
 * Delete a course by its ID
 */
export const deleteCourse = (id) => adminApi.delete(`/admin/courses/${id}`);

/**
 * Fetch all course enrollments requests
 */
export const getEnrollments = () => adminApi.get('/admin/course-enrollments');

/**
 * Approve or decline an enrollment request
 */
export const updateEnrollmentStatus = (id, status, adminMessage) => 
  adminApi.patch(`/admin/course-enrollments/${id}/status`, { status, adminMessage });
