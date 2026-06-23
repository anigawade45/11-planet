import adminApi from '@/lib/adminApi';

export const getResearchSubmissions = async () => {
  return adminApi.get('/admin/research');
};

export const getResearchDetails = async (id) => {
  return adminApi.get(`/admin/research/${id}`);
};

export const updateResearchStatus = async (id, contactStatus) => {
  return adminApi.patch(`/admin/research/${id}/status`, { contactStatus });
};
