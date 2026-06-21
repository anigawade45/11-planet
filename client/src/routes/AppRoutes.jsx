import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { AuthenticateWithRedirectCallback } from '@clerk/clerk-react';
import { routeConfig } from './routeConfig';
import ProtectedRoutes from './ProtectedRoutes';
import LoadingSpinner from '../components/shared/LoadingSpinner';
import NotFound from '../pages/general/NotFound';

export function AppRoutes() {
  const publicRoutes = routeConfig.filter(route => !route.protected);
  const protectedRoutes = routeConfig.filter(route => route.protected);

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
