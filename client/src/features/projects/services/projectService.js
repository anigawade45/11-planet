import * as projectApi from '../apis/projectApi';

export const ProjectService = {
  async getProjects(params = {}) {
    const response = await projectApi.getProjects(params);
    return response.data;
  },

  async getProjectById(id) {
    const response = await projectApi.getProjectById(id);
    return response.data;
  },

  async submitCustomProjectInquiry(formData, config = {}) {
    const response = await projectApi.submitCustomProjectInquiry(formData, config);
    return response.data;
  },

  async submitResearchInquiry(formData, config = {}) {
    const response = await projectApi.submitResearchInquiry(formData, config);
    return response.data;
  }
};
