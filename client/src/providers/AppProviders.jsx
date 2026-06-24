import React from 'react';
import { ClerkProvider } from '@clerk/clerk-react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '../context/ThemeContext';
import { AuthProvider } from '../context/AuthContext';
import clerkConfig from '../config/clerkConfig';

/**
 * Global App Providers component to wrap root context wrappers
 */
export default function AppProviders({ children }) {
  return (
    <ClerkProvider publishableKey={clerkConfig.publishableKey} afterSignOutUrl={clerkConfig.afterSignOutUrl}>
      <BrowserRouter>
        <ThemeProvider>
          <AuthProvider>
            {children}
          </AuthProvider>
        </ThemeProvider>
      </BrowserRouter>
    </ClerkProvider>
  );
}
