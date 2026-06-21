import * as courseApi from '../api/courseApi';

export const CourseService = {
  async getCourses() {
    const response = await courseApi.getCourses();
    return response.data;
  },

  async getCourseById(id) {
    const response = await courseApi.getCourseById(id);
    return response.data;
  }
};
