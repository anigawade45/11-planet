/**
 * Mock data fallback representing Internship postings
 */
export const MOCK_INTERNSHIPS = [
  {
    _id: 'mock-internship-101',
    role: 'React.js Developer Intern',
    company: '11-Planet Technologies',
    type: 'Online',
    domain: 'Frontend Engineering',
    posterUrl: '',
    mentor: { name: 'Dr. John Doe' },
    createdAt: new Date().toISOString(),
    status: 'Active',
    description: 'Build premium glassmorphism interfaces and interactive web components.'
  },
  {
    _id: 'mock-internship-102',
    role: 'Embedded Firmware Intern',
    company: 'Hardware Labs',
    type: 'Offline',
    domain: 'Robotics',
    posterUrl: '',
    mentor: { name: 'Prof. Alice Green' },
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    status: 'Active',
    description: 'Work with Arduino, Raspberry Pi, and hardware telemetry systems.'
  },
  {
    _id: 'mock-internship-103',
    role: 'Data Science Analyst',
    company: 'AI Research Group',
    type: 'Hybrid',
    domain: 'Artificial Intelligence',
    posterUrl: '',
    mentor: { name: 'N/A' },
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    status: 'Closed',
    description: 'Analyze telemetry dashboards and write data parsing scripts.'
  }
];

/**
 * Mock data fallback representing student internship applications
 */
export const MOCK_APPLICATIONS = [
  {
    _id: 'mock-app-001',
    fullName: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '9876543210',
    createdAt: new Date().toISOString(),
    status: 'Pending',
    adminNotes: '',
    internshipId: {
      _id: 'mock-internship-101',
      role: 'React.js Developer Intern',
      domain: 'Frontend Engineering',
      posterUrl: ''
    },
    studentId: {
      fullName: 'Jane Doe',
      email: 'jane.doe@example.com',
      contactNo: '9876543210'
    }
  },
  {
    _id: 'mock-app-002',
    fullName: 'Alex Smith',
    email: 'alex.smith@example.com',
    phone: '7896541230',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    status: 'Approved',
    adminNotes: 'Onboarding docs sent.',
    internshipId: {
      _id: 'mock-internship-102',
      role: 'Embedded Firmware Intern',
      domain: 'Robotics',
      posterUrl: ''
    }
  }
];
