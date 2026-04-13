import { useAuth } from '@clerk/clerk-react';
import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
  const { isLoaded, userId } = useAuth();

  if (!isLoaded) {
    // Still loading authentication state
    return <div>Loading...</div>;
  }

  if (!userId) {
    // User is not authenticated, redirect to sign-in
    return <Navigate to="/sign-in" replace />;
  }

  // User is authenticated, render the protected content
  return children;
};

export default ProtectedRoute;