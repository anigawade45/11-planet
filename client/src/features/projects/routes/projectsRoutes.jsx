import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const StudentProjects = lazy(() => import('@/features/projects/pages/StudentProjects'));
const StudentProjectDetail = lazy(() => import('@/features/projects/pages/StudentProjectDetail'));

export const projectsRoutes = [
  { path: ROUTES.STUDENT_PROJECTS, element: <StudentProjects />, protected: false },
  { path: ROUTES.STUDENT_PROJECT_DETAIL, element: <StudentProjectDetail />, protected: false }
];
