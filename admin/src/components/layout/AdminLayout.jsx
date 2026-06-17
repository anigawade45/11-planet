import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';
import { useLayout } from '@/context/LayoutContext';
import '@/styles/layout/AdminLayout.css';
import { motion } from 'framer-motion';

const AdminLayout = () => {
  const { isSidebarCollapsed } = useLayout();
  const [isMobile, setIsMobile] = React.useState(typeof window !== 'undefined' ? window.innerWidth < 768 : false);

  React.useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);
  
  const sidebarWidth = isMobile ? 0 : (isSidebarCollapsed ? 80 : 280);
  const layoutTransition = { type: 'spring', stiffness: 300, damping: 35, restDelta: 0.001 };

  return (
    <div className="fixed inset-0 m-0 p-0 bg-background text-foreground overflow-hidden transition-colors duration-500">
      {/* Ambient Premium Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-primary/20 dark:bg-primary/20 blur-[160px] pointer-events-none animate-float-ambient z-0" />
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-neon-cyan/10 dark:bg-neon-cyan/15 blur-[160px] pointer-events-none animate-float-ambient-reverse z-0" />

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
        <main className="flex-1 overflow-y-auto pt-8 px-6 md:px-10 pb-8 relative custom-scrollbar flex flex-col">
          {/* Background Grid */}
          <div className="absolute inset-0 bg-grid pointer-events-none opacity-30 dark:opacity-20 translate-y-20" />

          <div className="relative z-10 mx-auto flex-1 w-full max-w-[1600px]">
            <Outlet />
          </div>

          {/* Admin Footer */}
          <footer className="relative z-10 w-full max-w-[1600px] mx-auto mt-16 pt-6 border-t border-border/50 flex flex-col sm:flex-row items-center justify-between text-muted-foreground text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] gap-4 pb-4">
             <span className="opacity-60">&copy; 2026 11-Planet. All Systems Nominal.</span>
             <div className="flex gap-6 opacity-60">
                <a href="#" className="hover:text-primary hover:opacity-100 transition-all duration-300">Privacy Policy</a>
                <a href="#" className="hover:text-primary hover:opacity-100 transition-all duration-300">System Logs</a>
                <a href="#" className="hover:text-primary hover:opacity-100 transition-all duration-300">Support Center</a>
             </div>
          </footer>
        </main>
      </motion.div>
    </div>
  );
};

export default AdminLayout;
