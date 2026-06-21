import api from '../lib/api';
import { API_ENDPOINTS } from '../constants/apiEndpoints';

export const submitServiceInquiry = (formData, config = {}) =>
  api.post(`${API_ENDPOINTS.SERVICE_INQUIRIES}/inquiry`, formData, config);
