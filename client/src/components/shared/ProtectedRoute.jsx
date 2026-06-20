import { useAuth } from '@clerk/clerk-react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { isLoaded, userId } = useAuth();
  const location = useLocation();

  if (!isLoaded) {
    // Still loading authentication state
    return <div>Loading...</div>;
  }

  if (!userId) {
    // User is not authenticated, redirect to sign-in with redirect URL
    const redirectUrl = encodeURIComponent(location.pathname + location.search);
    return <Navigate to={`/sign-in?redirect=${redirectUrl}`} replace />;
  }

  // User is authenticated, render the protected content
  return children;
};

export default ProtectedRoute;