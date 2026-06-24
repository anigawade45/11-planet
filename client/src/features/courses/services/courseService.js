import * as courseApi from '../apis/courseApi';

const normalizeCourse = (c) => {
  if (!c) return null;
  return {
    ...c,
    posterUrl: c.posterUrl || c.thumbnail,
    domain: c.domain || c.category,
    studentsEnrolled: c.enrolled ?? c.studentsEnrolled ?? 0,
    rating: c.rating ?? 4.8,
    price: c.discountedPrice ?? c.price ?? c.basePrice ?? 0,
  };
};

export const CourseService = {
  async getCourses() {
    const response = await courseApi.getCourses();
    const data = response.data;
    if (data && Array.isArray(data.data)) {
      data.data = data.data.map(normalizeCourse);
    }
    return data;
  },

  async getCourseById(id) {
    const response = await courseApi.getCourseById(id);
    const data = response.data;
    if (data && data.data) {
      data.data = normalizeCourse(data.data);
    }
    return data;
  },

  async enrollInCourse(courseId, userData) {
    const response = await courseApi.enrollInCourse(courseId, userData);
    return response.data;
  },

  async getMyEnrollments() {
    const response = await courseApi.getMyEnrollments();
    const data = response.data;
    if (data && Array.isArray(data.data)) {
      data.data = data.data.map(item => ({
        ...item,
        courseId: normalizeCourse(item.courseId)
      }));
    }
    return data;
  }
};
