/**
 * Returns a Tailwind CSS class string for a project category badge.
 * @param {string} category
 * @returns {string}
 */
export const getCategoryColor = (category) => {
  if (category?.includes('School')) return 'bg-rose-500/10 text-rose-600 border-none';
  if (category?.includes('Diploma')) return 'bg-amber-500/10 text-amber-600 border-none';
  if (category?.includes('UG')) return 'bg-emerald-500/10 text-emerald-600 border-none';
  if (category?.includes('PG')) return 'bg-violet-500/10 text-violet-600 border-none';
  return 'bg-blue-500/10 text-blue-600 border-none';
};
