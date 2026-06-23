import adminApi from '@/lib/adminApi';

export const getServiceInquiries = async () => {
  return adminApi.get('/admin/service-inquiries');
};

export const getServiceInquiryDetails = async (id) => {
  return adminApi.get(`/admin/service-inquiries/${id}`);
};

export const updateServiceInquiryStatus = async (id, contactStatus) => {
  return adminApi.patch(`/admin/service-inquiries/${id}/status`, { contactStatus });
};
