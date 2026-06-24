import * as serviceApi from '../apis/serviceApi';

export const ServiceInquiryService = {
  async submitServiceInquiry(formData, config = {}) {
    const response = await serviceApi.submitServiceInquiry(formData, config);
    return response.data;
  }
};
