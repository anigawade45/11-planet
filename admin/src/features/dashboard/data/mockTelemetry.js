/**
 * Development fallback mock data for dashboard metrics and telemetry
 */
export const MOCK_STATS_DATA = {
  success: true,
  stats: {
    totalUsers: 1420,
    activeInternships: 48,
    totalCourses: 15,
    totalEnrollments: 384
  },
  activityData: [
    { day: 'Mon', Users: 120, Projects: 45 },
    { day: 'Tue', Users: 150, Projects: 62 },
    { day: 'Wed', Users: 180, Projects: 55 },
    { day: 'Thu', Users: 220, Projects: 70 },
    { day: 'Fri', Users: 290, Projects: 95 },
    { day: 'Sat', Users: 310, Projects: 80 },
    { day: 'Sun', Users: 340, Projects: 110 }
  ]
};

export const MOCK_COURSES_DATA = {
  success: true,
  data: [
    {
      _id: 'mock-course-1',
      title: 'Full Stack Web Development with MERN',
      basePrice: 4999,
      duration: '6 Months',
      domain: 'Web Development',
      posterUrl: '',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'mock-course-2',
      title: 'UI/UX Design Masterclass',
      basePrice: 0,
      duration: '4 Weeks',
      domain: 'Design',
      posterUrl: '',
      createdAt: new Date(Date.now() - 86400000).toISOString()
    }
  ]
};

export const MOCK_INTERNSHIPS_DATA = {
  success: true,
  internships: [
    {
      _id: 'mock-intern-1',
      role: 'React.js Developer Intern',
      stipend: '₹15,000/Month',
      company: '11-Planet Technologies',
      domain: 'Frontend Engineering',
      posterUrl: '',
      createdAt: new Date().toISOString()
    },
    {
      _id: 'mock-intern-2',
      role: 'Data Science Intern',
      stipend: 'Unpaid',
      company: 'Data Labs',
      domain: 'Artificial Intelligence',
      posterUrl: '',
      createdAt: new Date(Date.now() - 172800000).toISOString()
    }
  ]
};
