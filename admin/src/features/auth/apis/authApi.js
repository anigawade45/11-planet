import adminApi from '@/lib/adminApi';

export const loginAdmin = async (email, password) => {
  return adminApi.post('/admin/login', { email, password });
};
