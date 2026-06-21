import * as internshipApi from '../api/internshipApi';

export const InternshipService = {
  async getInternships() {
    const response = await internshipApi.getInternships();
    return response.data;
  },

  async getInternshipById(id) {
    const response = await internshipApi.getInternshipById(id);
    return response.data;
  }
};
