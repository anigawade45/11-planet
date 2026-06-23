/**
 * Filter list of courses based on search term, domain, level, and publish status.
 * 
 * @param {Array} courses List of course objects
 * @param {Object} filters Current filter state (search, domain, level, status)
 * @returns {Array} Filtered list of courses
 */
export const getFilteredCourses = (courses = [], filters = {}) => {
  let data = [...courses];
  
  if (filters.domain && filters.domain !== 'All') {
    data = data.filter(item => item.domain === filters.domain);
  }
  
  if (filters.level && filters.level !== 'All') {
    data = data.filter(item => item.level === filters.level);
  }
  
  if (filters.status && filters.status !== 'All') {
    data = data.filter(item => item.status === filters.status);
  }
  
  if (filters.search) {
    const q = filters.search.toLowerCase();
    data = data.filter(item =>
      (item.title && item.title.toLowerCase().includes(q)) ||
      (item.domain && item.domain.toLowerCase().includes(q))
    );
  }
  return data;
};

/**
 * Filter list of student course enrollments based on search query and status.
 * 
 * @param {Array} enrollments List of enrollment objects
 * @param {Object} filters Current filter state (search, status)
 * @returns {Array} Filtered list of enrollments
 */
export const getFilteredEnrollments = (enrollments = [], filters = {}) => {
  let data = [...enrollments];

  if (filters.status && filters.status !== 'All') {
    data = data.filter(item => item.status === filters.status);
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    data = data.filter(item =>
      (item.fullName && item.fullName.toLowerCase().includes(q)) ||
      (item.email && item.email.toLowerCase().includes(q)) ||
      (item.courseId && item.courseId.title && item.courseId.title.toLowerCase().includes(q))
    );
  }
  return data;
};
