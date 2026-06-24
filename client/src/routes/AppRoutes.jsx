import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthenticateWithRedirectCallback } from '@clerk/clerk-react';
import { featureRoutes, NotFound } from '@/features';
import ProtectedRoutes from './ProtectedRoutes';
import LoadingSpinner from '../components/shared/LoadingSpinner';

export function AppRoutes() {
  const publicRoutes = featureRoutes.public;
  const protectedRoutes = featureRoutes.protected;

  return (
    <Suspense fallback={<LoadingSpinner fullPage label="Materializing page..." />}>
      <Routes>
        {/* Public Routes */}
        {publicRoutes.map((route, index) => (
          <Route key={index} path={route.path} element={route.element} />
        ))}

        {/* SSO Callback Route */}
        <Route
          path="/sso-callback"
          element={<AuthenticateWithRedirectCallback />}
        />

        {/* Protected Routes */}
        <Route element={<ProtectedRoutes />}>
          {protectedRoutes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Route>

        {/* Fallback Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default AppRoutes;
