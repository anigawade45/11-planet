import { categoriesConfig } from '@/lib/constants';

/**
 * Re-export categorizations config mapping from base library
 */
export { categoriesConfig };

/**
 * Baseline filter parameters state for project listings
 */
export const DEFAULT_PROJECT_FILTERS = {
  search: '',
  selectedCategory: 'All',
  selectedSubcategory: 'All',
  showFilters: false
};
