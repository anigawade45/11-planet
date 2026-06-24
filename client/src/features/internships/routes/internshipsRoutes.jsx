import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const Internships = lazy(() => import('@/features/internships/pages/Internships'));
const InternshipDetail = lazy(() => import('@/features/internships/pages/InternshipDetail'));

export const internshipsRoutes = [
  { path: ROUTES.INTERNSHIPS, element: <Internships />, protected: false },
  { path: ROUTES.INTERNSHIP_DETAIL, element: <InternshipDetail />, protected: false }
];
