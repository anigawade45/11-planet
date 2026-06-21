import * as internshipApi from '../api/internshipApi';

export const InternshipService = {
  async getInternships(params = {}) {
    const response = await internshipApi.getInternships(params);
    return response.data;
  },

  async getInternshipById(id) {
    const response = await internshipApi.getInternshipById(id);
    return response.data;
  }
};
