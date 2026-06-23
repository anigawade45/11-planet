import React from 'react';
import Courses from '../pages/Courses';
import CourseEnrollments from '../pages/CourseEnrollments';

/**
 * Route configurations for the Courses module
 */
export const coursesRoutes = [
  {
    path: '/courses',
    element: <Courses />
  },
  // In case the enrollment page is hit directly
  {
    path: '/courses/enrollments',
    element: <CourseEnrollments isEmbedded={false} />
  }
];

export default coursesRoutes;
