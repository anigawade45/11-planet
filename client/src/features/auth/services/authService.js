import * as authApi from '../apis/authApi';

export const AuthService = {
  async getProfile() {
    const response = await authApi.getProfile();
    return response.data;
  },

  async createProfile(payload, config = {}) {
    const response = await authApi.createProfile(payload, config);
    return response.data;
  },

  async updateProfile(updates) {
    const response = await authApi.updateProfile(updates);
    return response.data;
  },

  async deleteProfile() {
    const response = await authApi.deleteProfile();
    return response.data;
  }
};
