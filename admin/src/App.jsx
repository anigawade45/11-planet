import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import AdminLayout from './components/layout/AdminLayout';
import AdminProtectedRoute from './components/layout/AdminProtectedRoute';
import Internships from './pages/Internships';
import Courses from './pages/Courses';
import Research from './pages/Research';
import ResearchDetails from './pages/ResearchDetails';
import CustomProjects from './pages/CustomProjects';
import CustomProjectDetails from './pages/CustomProjectDetails';
import ServiceInquiries from './pages/ServiceInquiries';
import ServiceInquiryDetails from './pages/ServiceInquiryDetails';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Users from './pages/Users';
import Applications from './pages/Applications';
import Settings from './pages/Settings';

function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={<AdminProtectedRoute />}>
        <Route element={<AdminLayout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/applications" element={<Applications />} />
          <Route path="/internships" element={<Internships />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/research" element={<Research />} />
          <Route path="/research/:id/researchDetails" element={<ResearchDetails />} />
          <Route path="/custom-projects" element={<CustomProjects />} />
          <Route path="/custom-projects/:id/details" element={<CustomProjectDetails />} />
          <Route path="/service-inquiries" element={<ServiceInquiries />} />
          <Route path="/service-inquiries/:id/details" element={<ServiceInquiryDetails />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Route>
    </Routes>
  );
}

export default App;