import React from 'react';
import Research from '../pages/Research';
import ResearchDetails from '../pages/ResearchDetails';

export const researchRoutes = [
  {
    path: '/research',
    element: <Research />
  },
  {
    path: '/research/:id/researchDetails',
    element: <ResearchDetails />
  }
];

export default researchRoutes;
