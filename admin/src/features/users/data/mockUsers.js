/**
 * Mock data representing registered users in the platform
 */
export const MOCK_USERS = [
  {
    _id: 'mock-user-001',
    username: 'Aniket Gawade',
    email: 'aniket.gawade@gmail.com',
    status: 'Active',
    createdAt: new Date(Date.now() - 30 * 86400000).toISOString()
  },
  {
    _id: 'mock-user-002',
    username: 'Prathamesh Patil',
    email: 'prathamesh.patil@gmail.com',
    status: 'Active',
    createdAt: new Date(Date.now() - 15 * 86400000).toISOString()
  },
  {
    _id: 'mock-user-003',
    username: 'Sneha Shinde',
    email: 'sneha.shinde@gmail.com',
    status: 'Banned',
    createdAt: new Date(Date.now() - 45 * 86400000).toISOString()
  },
  {
    _id: 'mock-user-004',
    username: 'John Doe',
    email: 'john.doe@gmail.com',
    status: 'Active',
    createdAt: new Date().toISOString()
  }
];
