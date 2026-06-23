/**
 * Filter list of custom project outline submissions based on search, period, and status.
 * 
 * @param {Array} data List of submission objects
 * @param {Object} filters Current filter configuration (searchQuery, filterPeriod, filterStatus)
 * @returns {Array} Filtered list
 */
export const getFilteredCustomProjects = (data = [], filters = {}) => {
  const { searchQuery = '', filterPeriod = 'All', filterStatus = 'All' } = filters;

  return data.filter(item => {
    // 1. Search Query
    const query = searchQuery.toLowerCase();
    const matchesSearch = (
      (item.student1Name || "").toLowerCase().includes(query) ||
      (item.student2Name || "").toLowerCase().includes(query) ||
      (item.student1Email || "").toLowerCase().includes(query) ||
      (item.student2Email || "").toLowerCase().includes(query) ||
      (item.student1Contact || "").toLowerCase().includes(query) ||
      (item.student2Contact || "").toLowerCase().includes(query) ||
      (item.domain || "").toLowerCase().includes(query) ||
      (item.techStack || "").toLowerCase().includes(query) ||
      (item.projectIdea || "").toLowerCase().includes(query)
    );

    // 2. Period Filter
    const itemDate = item.createdAt ? item.createdAt.substring(0, 10) : '';
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    let matchesPeriod = true;
    if (filterPeriod === 'Today') {
      matchesPeriod = itemDate === todayStr;
    } else if (filterPeriod === 'Week') {
      const date = new Date(itemDate);
      const diffTime = Math.abs(today - date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      matchesPeriod = diffDays <= 7;
    } else if (filterPeriod === 'Month') {
      matchesPeriod = itemDate.substring(0, 7) === todayStr.substring(0, 7);
    }

    // 3. Status Filter
    const matchesStatus = filterStatus === 'All' || item.contactStatus === filterStatus;

    return matchesSearch && matchesPeriod && matchesStatus;
  });
};
export default getFilteredCustomProjects;
