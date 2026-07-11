import api from '@/lib/api';
import { API_ENDPOINTS } from '@/constants/apiEndpoints';

export const getProfile = () => api.get(API_ENDPOINTS.USERS_ME);

export const createProfile = (payload, config = {}) => 
  api.post(API_ENDPOINTS.USERS_PROFILE, payload, config);

export const updateProfile = (updates) => 
  api.patch(API_ENDPOINTS.USERS_ME, updates);

export const deleteProfile = () =>
  api.delete(API_ENDPOINTS.USERS_ME);
