import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useAdminAuth } from '@/context/AdminAuthContext';

/**
 * Route guard checking if a session token is active and if the user possesses admin privileges.
 * Redirects to /login if criteria are unmet.
 */
const AdminGuard = () => {
  const { isAuthenticated, adminUser } = useAdminAuth();

  if (!isAuthenticated || !adminUser) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
};

export default AdminGuard;
