import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App.jsx';
import { AdminAuthProvider } from './context/AdminAuthContext';
import { Toaster } from './components/ui/sonner';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <AdminAuthProvider>
        <App />
        <Toaster position="top-right" richColors />
      </AdminAuthProvider>
    </BrowserRouter>
  </React.StrictMode>,
);
