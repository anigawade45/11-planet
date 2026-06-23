import React from 'react';
import Internships from '../pages/Internships';
import InternshipEnrollments from '../pages/InternshipEnrollments';

/**
 * Route configurations for the Internships module
 */
export const internshipsRoutes = [
  {
    path: '/internships',
    element: <Internships />
  },
  {
    path: '/internships/enrollments',
    element: <InternshipEnrollments isEmbedded={false} />
  }
];

export default internshipsRoutes;
