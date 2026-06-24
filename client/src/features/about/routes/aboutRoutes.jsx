import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const About = lazy(() => import('@/features/about/pages/About'));
const Team = lazy(() => import('@/features/about/pages/Team'));

export const aboutRoutes = [
  { path: ROUTES.ABOUT, element: <About />, protected: false },
  { path: ROUTES.TEAM, element: <Team />, protected: false }
];
