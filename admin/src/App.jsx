import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/layout/AdminLayout';
import AdminProtectedRoute from './components/layout/AdminProtectedRoute';
import { coursesRoutes } from './features/courses/routes/coursesRoutes';
import { internshipsRoutes } from './features/internships/routes/internshipsRoutes';
import { projectsRoutes } from './features/projects/routes/projectsRoutes';
import { researchRoutes } from './features/research/routes/researchRoutes';
import { customProjectsRoutes } from './features/custom-projects/routes/customProjectsRoutes';
import { serviceInquiriesRoutes } from './features/service-inquiries/routes/serviceInquiriesRoutes';
import { settingsRoutes } from './features/settings/routes/settingsRoutes';
import { usersRoutes } from './features/users/routes/usersRoutes';
import { authRoutes } from './features/auth/routes/authRoutes';
import { dashboardRoutes } from './features/dashboard/routes/dashboardRoutes';

function App() {
  return (
    <Routes>
      {authRoutes.map((route) => (
        <Route key={route.path} path={route.path} element={route.element} />
      ))}
      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          {dashboardRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {coursesRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {internshipsRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {projectsRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {customProjectsRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {researchRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {serviceInquiriesRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {settingsRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          {usersRoutes.map((route) => (
            <Route key={route.path} path={route.path} element={route.element} />
          ))}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;