import {
  LayoutDashboard,
  Briefcase,
  FileText,
  BookOpen,
  FlaskConical,
  Layers,
  MessageSquare,
  Users,
  UserCheck
} from 'lucide-react';

/**
 * Navigation configurations for the admin dashboard sidebar links
 */
export const sidebarConfig = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Courses', href: '/courses', icon: BookOpen },
  { label: 'Internships', href: '/internships', icon: Briefcase },
  { label: 'Student Projects', href: '/projects', icon: FileText },
  { label: 'Research', href: '/research', icon: FlaskConical },
  { label: 'Service Inquiries', href: '/service-inquiries', icon: MessageSquare },
  { label: 'Custom Projects', href: '/custom-projects', icon: Layers },
  { label: 'Users', href: '/users', icon: Users },
  { label: 'Employees', href: '/employees', icon: UserCheck }
];

export default sidebarConfig;
