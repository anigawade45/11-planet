import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const Home = lazy(() => import('@/features/home/pages/Home'));

export const homeRoutes = [
  { path: ROUTES.HOME, element: <Home />, protected: false }
];
