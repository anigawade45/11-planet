import adminApi from '@/lib/adminApi';

/**
 * Fetch all student custom project submissions
 */
export const getCustomProjects = () => adminApi.get('/admin/custom-projects');

/**
 * Fetch details of a single custom project submission
 */
export const getCustomProjectDetails = (id) => adminApi.get(`/admin/custom-projects/${id}`);

/**
 * Update the contact action status of a submission
 */
export const updateCustomProjectStatus = (id, contactStatus) => 
  adminApi.patch(`/admin/custom-projects/${id}/status`, { contactStatus });
