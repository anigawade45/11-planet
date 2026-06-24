import React, { lazy } from 'react';
import { ROUTES } from '@/constants/routes';

const SignInPage = lazy(() => import('@/features/auth/pages/SignInPage'));
const SignUpPage = lazy(() => import('@/features/auth/pages/SignUpPage'));

export const authRoutes = [
  { path: ROUTES.SIGN_IN, element: <SignInPage />, protected: false },
  { path: ROUTES.SIGN_UP, element: <SignUpPage />, protected: false }
];
