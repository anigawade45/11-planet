/**
 * Tailwind class mappings for different course difficulty levels
 */
export const LEVEL_COLORS = {
  Beginner: "bg-emerald-500/10 text-emerald-600 border-none",
  Intermediate: "bg-blue-500/10 text-blue-600 border-none",
  Advanced: "bg-violet-500/10 text-violet-600 border-none"
};

/**
 * Default search & filters state for courses list
 */
export const DEFAULT_COURSE_FILTERS = {
  search: '',
  domain: 'All',
  level: 'All',
  status: 'All'
};

/**
 * Default search & filters state for student course enrollments
 */
export const DEFAULT_ENROLLMENT_FILTERS = {
  search: '',
  status: 'All'
};

/**
 * Domain filter list
 */
export const DOMAIN_OPTIONS = ['All', 'IT', 'Hardware', 'Research', 'Design', 'Business'];

/**
 * Difficulty levels filter list
 */
export const LEVEL_OPTIONS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

/**
 * Enrollment registration statuses filter list
 */
export const ENROLLMENT_STATUS_OPTIONS = ['All', 'Pending', 'Approved', 'Rejected'];
