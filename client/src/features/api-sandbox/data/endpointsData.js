/**
 * Client-side API endpoints data for the API Sandbox
 * Covers all public + Clerk-authenticated client routes
 */
export const CLIENT_ENDPOINTS_DATA = [
  {
    category: 'Courses',
    endpoints: [
      {
        id: 'courses-list',
        name: 'Get All Published Courses',
        method: 'GET',
        path: '/courses',
        description: 'Fetches all published courses available on the platform.',
        requiresAuth: false,
      },
      {
        id: 'courses-get-by-id',
        name: 'Get Course by ID',
        method: 'GET',
        path: '/courses/:id',
        description: 'Fetches full details of a single course by its MongoDB ObjectID.',
        requiresAuth: false,
        params: ['id'],
      },
    ],
  },
  {
    category: 'Course Enrollments',
    endpoints: [
      {
        id: 'enrollments-create',
        name: 'Enroll in a Course',
        method: 'POST',
        path: '/enrollments',
        description: 'Submits a course enrollment request for the authenticated user.',
        requiresAuth: true,
        bodyTemplate: {
          courseId: '64f1c2e2a8b2c45d9e3f1234',
          fullName: 'Jane Doe',
          email: 'jane@example.com',
          phone: '9876543210',
        },
      },
      {
        id: 'enrollments-my',
        name: 'Get My Course Enrollments',
        method: 'GET',
        path: '/enrollments/my',
        description: 'Fetches all course enrollment requests submitted by the logged-in user.',
        requiresAuth: true,
      },
    ],
  },
  {
    category: 'Internships',
    endpoints: [
      {
        id: 'internships-list',
        name: 'Get All Active Internships',
        method: 'GET',
        path: '/internships',
        description: 'Fetches all active internship opportunities listed on the platform.',
        requiresAuth: false,
      },
      {
        id: 'internships-get-by-id',
        name: 'Get Internship by ID',
        method: 'GET',
        path: '/internships/:id',
        description: 'Fetches full details of a single internship by its MongoDB ObjectID.',
        requiresAuth: false,
        params: ['id'],
      },
    ],
  },
  {
    category: 'Internship Applications',
    endpoints: [
      {
        id: 'applications-create',
        name: 'Apply for an Internship',
        method: 'POST',
        path: '/applications',
        description: 'Submits an internship application for the authenticated user.',
        requiresAuth: true,
        bodyTemplate: {
          internshipId: '64f1c2e2a8b2c45d9e3f5678',
          fullName: 'Raj Sharma',
          email: 'raj@example.com',
          phone: '9123456789',
        },
      },
      {
        id: 'applications-my',
        name: 'Get My Internship Applications',
        method: 'GET',
        path: '/applications/my',
        description: 'Fetches all internship applications submitted by the logged-in user.',
        requiresAuth: true,
      },
    ],
  },
  {
    category: 'Student Projects',
    endpoints: [
      {
        id: 'projects-list',
        name: 'Get All Projects',
        method: 'GET',
        path: '/projects',
        description: 'Fetches all student projects. Supports filtering by category, subcategory, domain, and search query.',
        requiresAuth: false,
      },
      {
        id: 'projects-get-by-id',
        name: 'Get Project by ID',
        method: 'GET',
        path: '/projects/:id',
        description: 'Fetches full details of a single student project by its MongoDB ObjectID.',
        requiresAuth: false,
        params: ['id'],
      },
    ],
  },
  {
    category: 'Research Inquiries',
    endpoints: [
      {
        id: 'research-submit',
        name: 'Submit Research Inquiry',
        method: 'POST',
        path: '/research/inquiry',
        description: 'Submits a research mentorship inquiry. Attach your research outline document (PDF/DOC, max 5MB).',
        requiresAuth: false,
        requiresFileUpload: true,
        fileField: 'document',
        fileRequired: true,
        bodyTemplate: {
          fullName: 'Ananya Verma',
          email: 'ananya@example.com',
          contactNo: '9000000001',
          domain: 'Machine Learning',
          researchTopic: 'Federated Learning for Medical Imaging',
          message: 'I am looking for guidance on implementing federated learning for medical diagnosis using PyTorch.',
        },
      },
    ],
  },
  {
    category: 'Service Inquiries',
    endpoints: [
      {
        id: 'service-submit',
        name: 'Submit Service Inquiry',
        method: 'POST',
        path: '/service-inquiries/inquiry',
        description: 'Submits a B2B/client service inquiry. Reference document is optional (PDF/DOC, max 5MB).',
        requiresAuth: false,
        requiresFileUpload: true,
        fileField: 'document',
        fileRequired: false,
        bodyTemplate: {
          clientName: 'Rohan Patel',
          clientEmail: 'rohan@company.com',
          clientContact: '9123456780',
          companyName: 'TechCorp Pvt. Ltd.',
          serviceId: 'web-development',
          serviceTitle: 'Web Development',
          projectBrief: 'We need a full-stack web app for inventory management with real-time updates.',
          budgetRange: '₹1L–₹3L',
          timeline: '3 months',
        },
      },
    ],
  },
  {
    category: 'Custom Project Outlines',
    endpoints: [
      {
        id: 'custom-projects-submit',
        name: 'Submit Custom Project Outline',
        method: 'POST',
        path: '/custom-projects/inquiry',
        description: 'Submits a custom project outline with two student details. Attach your project outline document (PDF/DOC, max 5MB).',
        requiresAuth: false,
        requiresFileUpload: true,
        fileField: 'document',
        fileRequired: true,
        bodyTemplate: {
          projectName: 'Smart Irrigation System',
          student1Name: 'Arjun Mehta',
          student1Email: 'arjun@college.edu',
          student1Contact: '9000111222',
          student2Name: 'Priya Nair',
          student2Email: 'priya@college.edu',
          student2Contact: '9000333444',
          domain: 'IoT / Embedded Systems',
          techStack: 'ESP32, MQTT, React',
          projectIdea: 'An automated drip irrigation system that monitors soil moisture and weather data.',
        },
      },
    ],
  },
  {
    category: 'User Profile',
    endpoints: [
      {
        id: 'users-create-profile',
        name: 'Create / Sync User Profile',
        method: 'POST',
        path: '/users/profile',
        description: "Creates or syncs the logged-in Clerk user's profile in the local database.",
        requiresAuth: true,
        bodyTemplate: {
          fullName: 'John Doe',
          email: 'john@example.com',
          contactNo: '9999999999',
          bio: 'Computer Science student at XYZ University.',
        },
      },
      {
        id: 'users-get-me',
        name: 'Get My Profile',
        method: 'GET',
        path: '/users/me',
        description: "Returns the current logged-in user's full profile from the database.",
        requiresAuth: true,
      },
      {
        id: 'users-update-me',
        name: 'Update My Profile',
        method: 'PATCH',
        path: '/users/me',
        description: "Updates specific fields of the current user's profile.",
        requiresAuth: true,
        bodyTemplate: {
          fullName: 'John Updated',
          contactNo: '9876543210',
          bio: 'Updated bio here.',
        },
      },
    ],
  },
];

export default CLIENT_ENDPOINTS_DATA;
