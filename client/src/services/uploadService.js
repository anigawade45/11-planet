import api from '@/lib/api';

/**
 * Service to handle client-side file uploads dynamically
 */
export const uploadService = {
  /**
   * Uploads a single file to a designated backend endpoint
   * @param {File} file - The file object to upload
   * @param {string} endpoint - The target API route
   * @returns {Promise<Object>} The API response data containing upload details
   */
  async uploadFile(file, endpoint = '/upload') {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await api.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }
};

export default uploadService;
