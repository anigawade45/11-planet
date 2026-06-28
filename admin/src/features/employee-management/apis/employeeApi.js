import adminApi from '@/lib/adminApi';

/**
 * Fetch all employees
 */
export const getEmployees = () => adminApi.get('/employees');

/**
 * Create a new employee
 * Since profile photo is removed, this takes JSON payload.
 */
export const createEmployee = (data) => adminApi.post('/employees', data);

/**
 * Update an existing employee
 */
export const updateEmployee = (id, data) => adminApi.put(`/employees/${id}`, data);

/**
 * Delete an employee by ID
 */
export const deleteEmployee = (id) => adminApi.delete(`/employees/${id}`);
