/**
 * Metadata configuration mapping all available backend API endpoints for Swagger-like UI testing
 */
export const ENDPOINTS_DATA = [
  {
    category: 'Authentication',
    endpoints: [
      {
        id: 'auth-login',
        name: 'Login Admin',
        method: 'POST',
        path: '/admin/login',
        description: 'Authenticates administrator credentials and returns session tokens.',
        requiresAuth: false,
        bodyTemplate: {
          email: 'admin@11planet.com',
          password: 'password123'
        }
      },
      {
        id: 'auth-seed',
        name: 'Seed Admin',
        method: 'POST',
        path: '/admin/seed',
        description: 'Seeds standard administrator profiles (for local development/testing).',
        requiresAuth: false,
        bodyTemplate: {}
      }
    ]
  },
  {
    category: 'System Diagnostics',
    endpoints: [
      {
        id: 'diag-stats',
        name: 'Get Dashboard Statistics',
        method: 'GET',
        path: '/admin/stats',
        description: 'Retrieves totals, analytics metrics, and graph plots for the admin dashboard.',
        requiresAuth: true
      }
    ]
  },
  {
    category: 'User Management',
    endpoints: [
      {
        id: 'users-list',
        name: 'Get All Registered Users',
        method: 'GET',
        path: '/admin/users',
        description: 'Fetches list of all users registered on the platform.',
        requiresAuth: true
      }
    ]
  },
  {
    category: 'Internships Opportunities',
    endpoints: [
      {
        id: 'internships-list',
        name: 'Get All Internships',
        method: 'GET',
        path: '/admin/internships',
        description: 'Fetches all internship opportunities.',
        requiresAuth: true
      },
      {
        id: 'internships-create',
        name: 'Create Internship',
        method: 'POST',
        path: '/admin/internships',
        description: 'Publishes a new internship posting.',
        requiresAuth: true,
        bodyTemplate: {
          role: 'React Native Developer Intern',
          company: '11-Planet Technologies',
          type: 'Online',
          domain: 'Mobile App',
          stipend: '₹5,000/month',
          duration: '3 Months',
          maxStudents: 5,
          deadline: '2026-12-31',
          description: 'Help construct BLE telemetry applications and reactive dashboards.',
          skills: ['React Native', 'TypeScript', 'BLE'],
          requirements: ['Basic JS knowledge', 'Understanding of React rendering cycles'],
          whatYouLearn: ['Bluetooth integration', 'State management']
        }
      },
      {
        id: 'internships-update',
        name: 'Update Internship Status',
        method: 'PATCH',
        path: '/admin/internships/:id',
        description: 'Modifies specific properties or variables of a course or internship posting.',
        requiresAuth: true,
        params: ['id'],
        bodyTemplate: {
          status: 'Closed'
        }
      },
      {
        id: 'internships-delete',
        name: 'Delete Internship opportunity',
        method: 'DELETE',
        path: '/admin/internships/:id',
        description: 'Deletes a selected internship opportunity from database records.',
        requiresAuth: true,
        params: ['id']
      }
    ]
  },
  {
    category: 'Research Submissions',
    endpoints: [
      {
        id: 'research-list',
        name: 'Get All Research outlines',
        method: 'GET',
        path: '/admin/research',
        description: 'Retrieves all student research outline inquiries.',
        requiresAuth: true
      },
      {
        id: 'research-details',
        name: 'Get Research Details by ID',
        method: 'GET',
        path: '/admin/research/:id',
        description: 'Retrieves full questionnaire metrics for a research outline entry.',
        requiresAuth: true,
        params: ['id']
      },
      {
        id: 'research-update-status',
        name: 'Update Research status',
        method: 'PATCH',
        path: '/admin/research/:id/status',
        description: 'Marks a research inquiry contact status (e.g. contacted, discarded).',
        requiresAuth: true,
        params: ['id'],
        bodyTemplate: {
          contactStatus: 'contacted'
        }
      }
    ]
  },
  {
    category: 'Custom Project Outlines',
    endpoints: [
      {
        id: 'custom-projects-list',
        name: 'Get All Custom Projects',
        method: 'GET',
        path: '/admin/custom-projects',
        description: 'Retrieves all student custom project outline inquiries.',
        requiresAuth: true
      },
      {
        id: 'custom-projects-details',
        name: 'Get Custom Project Details by ID',
        method: 'GET',
        path: '/admin/custom-projects/:id',
        description: 'Retrieves full details for a custom project outline request.',
        requiresAuth: true,
        params: ['id']
      },
      {
        id: 'custom-projects-update-status',
        name: 'Update Custom Project status',
        method: 'PATCH',
        path: '/admin/custom-projects/:id/status',
        description: 'Updates student contact status for a custom project outline.',
        requiresAuth: true,
        params: ['id'],
        bodyTemplate: {
          contactStatus: 'contacted'
        }
      }
    ]
  },
  {
    category: 'Service Inquiries',
    endpoints: [
      {
        id: 'service-inquiries-list',
        name: 'Get All Service Inquiries',
        method: 'GET',
        path: '/admin/service-inquiries',
        description: 'Retrieves all corporate/B2B service inquiries.',
        requiresAuth: true
      },
      {
        id: 'service-inquiries-details',
        name: 'Get Service Inquiry Details by ID',
        method: 'GET',
        path: '/admin/service-inquiries/:id',
        description: 'Retrieves full specifications for a service inquiry request.',
        requiresAuth: true,
        params: ['id']
      },
      {
        id: 'service-inquiries-update-status',
        name: 'Update Service Inquiry status',
        method: 'PATCH',
        path: '/admin/service-inquiries/:id/status',
        description: 'Updates client contact status for a service inquiry outline.',
        requiresAuth: true,
        params: ['id'],
        bodyTemplate: {
          contactStatus: 'contacted'
        }
      }
    ]
  }
];

export default ENDPOINTS_DATA;
