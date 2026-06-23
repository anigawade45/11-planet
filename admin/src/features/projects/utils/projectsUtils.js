/**
 * Returns Tailwind class style names based on project category classifications.
 * 
 * @param {string} category Category name (e.g. School, UG, PG, Diploma)
 * @returns {string} Tailwind classes
 */
export const getCategoryColor = (category = '') => {
  if (category?.includes('School')) return 'bg-rose-500/10 text-rose-600 border-none';
  if (category?.includes('Diploma')) return 'bg-amber-500/10 text-amber-600 border-none';
  if (category?.includes('UG')) return 'bg-emerald-500/10 text-emerald-600 border-none';
  if (category?.includes('PG')) return 'bg-violet-500/10 text-violet-600 border-none';
  return 'bg-blue-500/10 text-blue-600 border-none';
};

/**
 * Filter projects lists based on search term, category classification, and subcategory.
 * 
 * @param {Array} projects List of project objects
 * @param {Object} filters Filter parameters (search, selectedCategory, selectedSubcategory)
 * @returns {Array} Filtered list
 */
export const getFilteredProjects = (projects = [], filters = {}) => {
  const { search = '', selectedCategory = 'All', selectedSubcategory = 'All' } = filters;
  
  return projects.filter(item => {
    const matchesSearch = !search || 
      (item.name && item.name.toLowerCase().includes(search.toLowerCase())) ||
      (item.domain && item.domain.toLowerCase().includes(search.toLowerCase())) ||
      (item.tags && item.tags.some(t => t.toLowerCase().includes(search.toLowerCase())));
    
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesSubcategory = selectedSubcategory === 'All' || item.subcategory === selectedSubcategory;

    return matchesSearch && matchesCategory && matchesSubcategory;
  });
};
