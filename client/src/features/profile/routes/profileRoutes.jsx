import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const Profile = lazy(() => import('@/features/profile/pages/Profile'));

export const profileRoutes = [
  { path: ROUTES.PROFILE, element: <Profile />, protected: true }
];
