import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const Research = lazy(() => import('@/features/research/pages/Research'));

export const researchRoutes = [
  { path: ROUTES.RESEARCH, element: <Research />, protected: false }
];
