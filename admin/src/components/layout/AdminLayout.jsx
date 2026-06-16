import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';
import { useLayout } from '@/context/LayoutContext';
import '@/styles/layout/AdminLayout.css';
import { motion } from 'framer-motion';

const AdminLayout = () => {
  const { isSidebarCollapsed } = useLayout();
<<<<<<< HEAD
  const [isMobile, setIsMobile] = React.useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);
=======
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const collapsed = isMobile ? true : isSidebarCollapsed;
  const sidebarWidth = collapsed ? 80 : 280;
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const sidebarWidth = isMobile ? 0 : (isSidebarCollapsed ? 80 : 280);
  const layoutTransition = { type: 'spring', stiffness: 300, damping: 35, restDelta: 0.001 };

  return (
    <div className="fixed inset-0 m-0 p-0 bg-background text-foreground overflow-hidden transition-colors duration-500">
      <AdminSidebar />

      <motion.div 
        animate={{ 
          left: sidebarWidth,
          width: `calc(100% - ${sidebarWidth}px)`
        }}
        transition={layoutTransition}
        className="fixed inset-y-0 right-0 flex flex-col min-w-0 h-full overflow-hidden"
      >
        {/* Fixed Topbar - Now part of the content panel's local frame */}
        <AdminTopbar />

        {/* Scrollable Section */}
        <main className="flex-1 overflow-y-auto pt-8 px-6 md:px-10 relative custom-scrollbar">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-grid pointer-events-none opacity-30 dark:opacity-20 translate-y-20" />

          <div className="relative z-10 mx-auto">
            <Outlet />
          </div>
        </main>
      </motion.div>
    </div>
  );
};

export default AdminLayout;
