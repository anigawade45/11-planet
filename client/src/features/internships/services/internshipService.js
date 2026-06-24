import * as internshipApi from '../apis/internshipApi';

export const InternshipService = {
  async getInternships(params = {}) {
    const response = await internshipApi.getInternships(params);
    return response.data;
  },

  async getInternshipById(id) {
    const response = await internshipApi.getInternshipById(id);
    return response.data;
  },

  async applyForInternship(formData) {
    const response = await internshipApi.applyForInternship(formData);
    return response.data;
  },

  async getMyApplications() {
    const response = await internshipApi.getMyApplications();
    return response.data;
  }
};
