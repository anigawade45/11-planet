import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from '@/components/layout/AdminLayout';
import AdminGuard from '@/guards/AdminGuard';
import { featureRoutes } from '@/features';

/**
 * Centrally manages the global application layout routing and guards
 */
export const AppRoutes = () => {
  return (
    <Routes>
      {/* Publicly accessible authentication routes */}
      {featureRoutes.auth.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
      
      {/* Authenticated Admin-only layout views */}
      <Route element={<AdminGuard />}>
        <Route element={<AdminLayout />}>
          {featureRoutes.protected.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          
          {/* Catch-all fallback redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
};

export default AppRoutes;
