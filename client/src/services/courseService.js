import * as courseApi from '../api/courseApi';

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
  }
};
