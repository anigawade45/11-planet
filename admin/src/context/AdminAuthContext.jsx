import React, { createContext, useContext, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '@/services/authService';

const AdminAuthContext = createContext();

export const AdminAuthProvider = ({ children }) => {
  const [token, setToken] = useState(authService.getToken());
  const [adminUser, setAdminUser] = useState(authService.getUser());
  const navigate = useNavigate();

  const login = (newToken, user) => {
    authService.setSession(newToken, user);
    setToken(newToken);
    setAdminUser(user);
    navigate('/');
  };

  const logout = async () => {
    await authService.logout();
    setToken(null);
    setAdminUser(null);
    navigate('/login');
  };

  const isAuthenticated = !!token;

  return (
    <AdminAuthContext.Provider value={{ token, adminUser, login, logout, isAuthenticated }}>
      {children}
    </AdminAuthContext.Provider>
  );
};

export const useAdminAuth = () => {
  const context = useContext(AdminAuthContext);
  if (!context) {
    throw new Error('useAdminAuth must be used within an AdminAuthProvider');
  }
  return context;
};
