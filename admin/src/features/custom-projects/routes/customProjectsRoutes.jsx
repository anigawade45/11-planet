import React from 'react';
import CustomProjects from '../pages/CustomProjects';
import CustomProjectDetails from '../pages/CustomProjectDetails';

/**
 * Route configurations for Custom Projects outline submissions feature module
 */
export const customProjectsRoutes = [
  {
    path: '/custom-projects',
    element: <CustomProjects />
  },
  {
    path: '/custom-projects/:id/details',
    element: <CustomProjectDetails />
  }
];

export default customProjectsRoutes;
