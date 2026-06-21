import React from 'react';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '@clerk/clerk-react';

export function ProtectedRoutes() {
  const { isLoaded, userId } = useAuth();
  const location = useLocation();

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-muted-foreground">
        <div className="relative w-12 h-12">
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
          <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  if (!userId) {
    const redirectUrl = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/sign-in?redirect=${redirectUrl}`} replace />;
  }

  return <Outlet />;
}

export default ProtectedRoutes;
