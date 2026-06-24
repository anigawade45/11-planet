import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const CustomProjects = lazy(() => import('@/features/custom-projects/pages/CustomProjects'));

export const customProjectsRoutes = [
  { path: ROUTES.CUSTOM_PROJECTS, element: <CustomProjects />, protected: false }
];
