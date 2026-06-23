import adminApi from '@/lib/adminApi';

/**
 * Fetch all projects
 */
export const getProjects = () => adminApi.get('/projects');

/**
 * Delete a project by ID
 */
export const deleteProject = (id) => adminApi.delete(`/projects/${id}`);
