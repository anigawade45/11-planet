/**
 * CSS Tailwind class configurations for different internship model types
 */
export const TYPE_CLASSES = {
  Online: "bg-blue-500/10 text-blue-600 border-none",
  Offline: "bg-violet-500/10 text-violet-600 border-none",
  Hybrid: "bg-amber-500/10 text-amber-600 border-none"
};

/**
 * Baseline filter parameters for internships
 */
export const DEFAULT_INTERNSHIP_FILTERS = {
  status: 'All',
  type: 'All',
  search: ''
};

/**
 * Baseline filter parameters for student internship applications
 */
export const DEFAULT_APPLICATION_FILTERS = {
  search: '',
  status: 'All'
};

/**
 * Filter dropdown status options for postings
 */
export const STATUS_OPTIONS = ['All', 'Active', 'Closed'];

/**
 * Filter dropdown type options for postings
 */
export const TYPE_OPTIONS = ['All', 'Online', 'Offline', 'Hybrid'];

/**
 * Filter dropdown status options for applications
 */
export const APPLICATION_STATUS_OPTIONS = ['All', 'Pending', 'Approved', 'Rejected'];
