import adminApi from '@/lib/adminApi';

export const getUsersList = async () => {
  return adminApi.get('/admin/users');
};
