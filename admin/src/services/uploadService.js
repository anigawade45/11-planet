import adminApi from '@/lib/adminApi';

/**
 * Service to handle client-side and admin-side file uploads dynamically
 */
export const uploadService = {
  /**
   * Uploads a single file to a designated backend endpoint
   * @param {File} file - The file object to upload
   * @param {string} endpoint - The target API route
   * @returns {Promise<Object>} The API response data containing upload details (e.g. url, paths)
   */
  async uploadFile(file, endpoint = '/admin/upload') {
    const formData = new FormData();
    formData.append('file', file);
    
    const response = await adminApi.post(endpoint, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    return response.data;
  }
};

export default uploadService;
