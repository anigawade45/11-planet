/**
 * Development fallback mock dataset for Courses
 */
export const MOCK_COURSES = [
  {
    _id: 'mock-course-101',
    title: 'Full Stack Web Development with MERN',
    domain: 'IT',
    level: 'Beginner',
    duration: '6 Months',
    basePrice: 4999,
    discountedPrice: 2999,
    enrolled: 45,
    status: 'Published',
    posterUrl: ''
  },
  {
    _id: 'mock-course-102',
    title: 'UI/UX Design Masterclass',
    domain: 'Design',
    level: 'Intermediate',
    duration: '4 Weeks',
    basePrice: 1999,
    discountedPrice: 999,
    enrolled: 18,
    status: 'Draft',
    posterUrl: ''
  },
  {
    _id: 'mock-course-103',
    title: 'Embedded Systems & Arduino Programming',
    domain: 'Hardware',
    level: 'Advanced',
    duration: '3 Months',
    basePrice: 0,
    discountedPrice: 0,
    enrolled: 30,
    status: 'Published',
    posterUrl: ''
  }
];

/**
 * Development fallback mock dataset for Course Enrollments
 */
export const MOCK_ENROLLMENTS = [
  {
    _id: 'mock-enrollment-001',
    fullName: 'Jane Doe',
    email: 'jane.doe@example.com',
    phone: '9876543210',
    createdAt: new Date().toISOString(),
    status: 'Pending',
    adminMessage: '',
    courseId: {
      _id: 'mock-course-101',
      title: 'Full Stack Web Development with MERN',
      domain: 'IT',
      posterUrl: ''
    },
    studentId: {
      fullName: 'Jane Doe',
      email: 'jane.doe@example.com',
      contactNo: '9876543210'
    }
  },
  {
    _id: 'mock-enrollment-002',
    fullName: 'John Smith',
    email: 'john.smith@example.com',
    phone: '8765432109',
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    status: 'Approved',
    adminMessage: 'Welcome to the course!',
    courseId: {
      _id: 'mock-course-103',
      title: 'Embedded Systems & Arduino Programming',
      domain: 'Hardware',
      posterUrl: ''
    }
  }
];
