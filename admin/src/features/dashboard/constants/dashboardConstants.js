import { Users, Briefcase, FileText, ClipboardCheck } from 'lucide-react';

/**
 * Metadata configuration for stats card cards, including Lucide icons and colors
 */
export const STATS_METADATA = [
  { title: 'Total Users', icon: Users, trend: 'up', trendValue: 12, iconColor: 'text-neon-cyan' },
  { title: 'Active Internships', icon: Briefcase, trend: 'up', trendValue: 8, iconColor: 'text-emerald-400' },
  { title: 'Total Courses', icon: FileText, trend: 'up', trendValue: 3, iconColor: 'text-rose-400' },
  { title: 'Total Enrollments', icon: ClipboardCheck, trend: 'up', trendValue: 15, iconColor: 'text-amber-400' },
];

/**
 * Default baseline activity telemetry data structure
 */
export const INITIAL_ACTIVITY_DATA = [
  { day: 'Mon', Users: 0, Projects: 0 },
  { day: 'Tue', Users: 0, Projects: 0 },
  { day: 'Wed', Users: 0, Projects: 0 },
  { day: 'Thu', Users: 0, Projects: 0 },
  { day: 'Fri', Users: 0, Projects: 0 },
  { day: 'Sat', Users: 0, Projects: 0 },
  { day: 'Sun', Users: 0, Projects: 0 },
];
