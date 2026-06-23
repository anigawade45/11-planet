/**
 * Filters the list of internship postings based on search, status, and type.
 * 
 * @param {Array} internships List of internship objects
 * @param {Object} filters Current filter state
 * @returns {Array} Filtered list
 */
export const getFilteredInternships = (internships = [], filters = {}) => {
  let data = [...internships];
  
  if (filters.status && filters.status !== 'All') {
    data = data.filter(item => item.status === filters.status);
  }
  
  if (filters.type && filters.type !== 'All') {
    data = data.filter(item => item.type === filters.type);
  }
  
  if (filters.search) {
    const query = filters.search.toLowerCase();
    data = data.filter(item =>
      (item.role && item.role.toLowerCase().includes(query)) ||
      (item.company && item.company.toLowerCase().includes(query)) ||
      (item.domain && item.domain.toLowerCase().includes(query))
    );
  }
  return data;
};

/**
 * Filters student internship applications based on search query and approval status.
 * 
 * @param {Array} applications List of application objects
 * @param {Object} filters Current filter state
 * @returns {Array} Filtered list
 */
export const getFilteredApplications = (applications = [], filters = {}) => {
  let data = [...applications];

  if (filters.status && filters.status !== 'All') {
    data = data.filter(item => item.status === filters.status);
  }

  if (filters.search) {
    const q = filters.search.toLowerCase();
    data = data.filter(item =>
      (item.fullName && item.fullName.toLowerCase().includes(q)) ||
      (item.email && item.email.toLowerCase().includes(q)) ||
      (item.internshipId && item.internshipId.role && item.internshipId.role.toLowerCase().includes(q)) ||
      (item.internshipId && item.internshipId.domain && item.internshipId.domain.toLowerCase().includes(q))
    );
  }
  return data;
};
