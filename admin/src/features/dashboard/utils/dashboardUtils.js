/**
 * Processes latest courses and internships to extract and format a combined feed of recent items.
 * 
 * @param {Array} courses List of course objects from API
 * @param {Array} internships List of internship objects from API
 * @returns {Array} Combined, sorted list of recent items
 */
export const processRecentItems = (courses = [], internships = []) => {
  let latestCourse = null;
  if (courses.length > 0) {
    const sortedCourses = [...courses].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    latestCourse = sortedCourses[0];
  }

  let latestInternship = null;
  if (internships.length > 0) {
    const sortedInternships = [...internships].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    latestInternship = sortedInternships[0];
  }

  const items = [];
  if (latestCourse) {
    items.push({
      id: latestCourse._id,
      name: latestCourse.title,
      domain: latestCourse.domain || 'General',
      posterUrl: latestCourse.posterUrl,
      createdAt: latestCourse.createdAt,
      type: 'Course',
      badgeText: latestCourse.basePrice === 0 ? 'Free' : `₹${latestCourse.basePrice}`,
      extraDetail: latestCourse.duration || 'Flexible'
    });
  }
  if (latestInternship) {
    items.push({
      id: latestInternship._id,
      name: latestInternship.role,
      domain: latestInternship.domain || 'General',
      posterUrl: latestInternship.posterUrl,
      createdAt: latestInternship.createdAt,
      type: 'Internship',
      badgeText: latestInternship.stipend || 'Free',
      extraDetail: latestInternship.company
    });
  }
  items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  return items;
};

/**
 * Combines raw API response stats with UI card metadata (icons, trends, colors).
 * 
 * @param {Object} statsData Raw metrics object from API
 * @param {Array} statsMetadata Metric configuration templates
 * @returns {Array} Formatted metric card configurations
 */
export const formatStatsCardValues = (statsData = {}, statsMetadata = []) => {
  const { totalUsers = 0, activeInternships = 0, totalCourses = 0, totalEnrollments = 0 } = statsData;
  
  return statsMetadata.map((meta) => {
    let value = '0';
    if (meta.title === 'Total Users') {
      value = totalUsers.toLocaleString();
    } else if (meta.title === 'Active Internships') {
      value = activeInternships.toString();
    } else if (meta.title === 'Total Courses') {
      value = totalCourses.toString();
    } else if (meta.title === 'Total Enrollments') {
      value = totalEnrollments.toString();
    }
    return {
      ...meta,
      value
    };
  });
};
