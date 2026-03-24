import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './styles/index.css';
import App from './App.jsx';
import { ThemeProvider } from './context/ThemeContext';
import { LayoutProvider } from './context/LayoutContext';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { Toaster } from './components/ui/sonner';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <LayoutProvider>
        <ThemeProvider>
          <AdminAuthProvider>
            <App />
            <Toaster position="top-right" richColors />
          </AdminAuthProvider>
        </ThemeProvider>
      </LayoutProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
