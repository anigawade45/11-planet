import adminApi from '@/lib/adminApi';

/**
 * Fetch all internships
 */
export const getInternships = () => adminApi.get('/internships');

/**
 * Delete an internship posting by ID
 */
export const deleteInternship = (id) => adminApi.delete(`/internships/${id}`);

/**
 * Fetch all student internship applications
 */
export const getEnrollments = () => adminApi.get('/admin/internship-enrollments');

/**
 * Update the status of an internship application (Approved, Rejected) with notes
 */
export const updateEnrollmentStatus = (id, status, adminNotes) => 
  adminApi.patch(`/admin/internship-enrollments/${id}/status`, { status, adminNotes });
