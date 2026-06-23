/**
 * Baseline filter parameters state for custom project submissions list
 */
export const DEFAULT_FILTERS = {
  searchQuery: '',
  filterPeriod: 'All',
  filterStatus: 'All'
};

/**
 * Filter dropdown status options for student custom outline inquiries
 */
export const STATUS_OPTIONS = [
  { value: 'All', label: 'All Statuses' },
  { value: 'not contacted', label: 'Not Contacted' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'discarded', label: 'Discarded' }
];

/**
 * Filter dropdown date range period options
 */
export const PERIOD_OPTIONS = [
  { value: 'All', label: 'All Time' },
  { value: 'Today', label: 'Today' },
  { value: 'Week', label: 'This Week' },
  { value: 'Month', label: 'This Month' }
];
