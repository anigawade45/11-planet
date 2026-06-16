import React, { useState, useEffect } from 'react';
import '@/styles/layout/AdminSidebar.css';

import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Users,
  Briefcase,
  FileText,
  BookOpen,
  FlaskConical,
  BarChart3,
  Settings,
  ChevronLeft,
  ChevronRight,
  Rocket
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { useLayout } from '@/context/LayoutContext';

const navItems = [
  { label: 'Dashboard', href: '/', icon: LayoutDashboard },
  { label: 'Users', href: '/users', icon: Users },
  { label: 'Internships', href: '/internships', icon: Briefcase },
  { label: 'Applications', href: '/applications', icon: FileText },
  { label: 'Courses', href: '/courses', icon: BookOpen },
  { label: 'Research', href: '/research', icon: FlaskConical },
  { label: 'Reports', href: '/reports', icon: BarChart3 },
  { label: 'Settings', href: '/settings', icon: Settings },
];

const AdminSidebar = () => {
  const { isSidebarCollapsed, toggleSidebar, isMobileMenuOpen, toggleMobileMenu } = useLayout();
  const { logout } = useAdminAuth();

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

  return (
<<<<<<< HEAD
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleMobileMenu}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden"
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ 
          width: isSidebarCollapsed ? 80 : 280,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 35 }}
        className={cn(
          "fixed top-0 bottom-0 left-0 z-[70] flex flex-col bg-white/95 dark:bg-dsb-1/95 backdrop-blur-2xl text-foreground dark:text-white border-r border-border dark:border-white/10 overflow-hidden rounded-none shadow-[4px_0_24px_rgba(0,0,0,0.05)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.3)] sidebar-cosmic-light h-full transition-all duration-500 md:translate-x-0",
          isMobileMenuOpen ? "translate-x-0 w-[280px]" : "-translate-x-full"
        )}
      >
=======
    <motion.aside
      initial={false}
      animate={{ width: collapsed ? 80 : 280 }}
      transition={{ type: 'spring', stiffness: 300, damping: 35, restDelta: 0.001 }}
      className="fixed top-0 bottom-0 left-0 z-50 flex flex-col bg-white/95 dark:bg-dsb-1/95 backdrop-blur-2xl text-foreground dark:text-white border-r border-border dark:border-white/10 overflow-hidden rounded-none shadow-[4px_0_24px_rgba(0,0,0,0.05)] dark:shadow-[4px_0_24px_rgba(0,0,0,0.3)] sidebar-cosmic-light h-full"
    >
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
      {/* Logo Section */}
      <div className="p-6 flex items-center gap-4 border-b border-border dark:border-white/5 h-20 shrink-0 bg-muted/30 dark:bg-white/5">
        <div className="w-10 h-10 rounded-xl bg-linear-to-br from-dsb-2 to-bs flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(0,224,255,0.2)] border border-neon-cyan/30">
          <Rocket className="text-neon-cyan w-6 h-6 animate-pulse" />
        </div>
        <AnimatePresence>
          {!collapsed && (
            <motion.span
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="font-black text-xl tracking-tighter whitespace-nowrap text-gradient-white uppercase"
            >
              11-Planet
            </motion.span>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => (
          <NavLink
            key={item.href}
            to={item.href}
            end={item.href === '/'}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-4 px-4 py-3 rounded-2xl transition-all duration-300 group relative overflow-hidden",
                isActive
                  ? "bg-primary/10 dark:bg-white/10 text-primary dark:text-neon-cyan border border-primary/20 dark:border-neon-cyan/20 shadow-[0_0_15px_rgba(0,224,255,0.08)]"
                  : "text-muted-foreground hover:bg-muted/50 dark:hover:bg-white/5 hover:text-foreground dark:hover:text-white"
              )
            }
          >
            {({ isActive }) => (
              <>
                <item.icon className={cn(
                  "w-5 h-5 shrink-0 transition-all duration-300",
                  isActive ? "text-primary dark:text-neon-cyan" : "group-hover:text-primary dark:group-hover:text-neon-cyan"
                )} />
                <AnimatePresence>
                  {!collapsed && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-bold tracking-wide whitespace-nowrap uppercase"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </AnimatePresence>

                {/* Active Indicator Pillar */}
                <div
                  className={cn(
                    "absolute left-0 top-1/2 -translate-y-1/2 h-8 w-1.5 rounded-r-full bg-linear-to-b from-primary to-bs shadow-[0_0_15px_rgba(0,224,255,0.4)] transition-all duration-500",
                    isActive ? "opacity-100 scale-100" : "opacity-0 scale-y-0"
                  )}
                />
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section - hidden on mobile viewports */}
      {!isMobile && (
        <div className="p-4 border-t border-border dark:border-white/5 space-y-3 bg-muted/20 dark:bg-black/20 shrink-0">
          {/* Collapse Toggle */}
          <button
            onClick={toggleSidebar}
            className="w-full flex items-center justify-center py-3 rounded-2xl bg-muted dark:bg-white/5 hover:bg-primary/10 dark:hover:bg-white/10 transition-all border border-transparent hover:border-primary/20 dark:hover:border-white/10 group"
            title={collapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {collapsed ? (
              <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary dark:group-hover:text-neon-cyan transition-colors" />
            ) : (
              <div className="flex items-center gap-2 text-muted-foreground group-hover:text-primary dark:group-hover:text-neon-cyan transition-colors">
                <ChevronLeft className="w-5 h-5" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em]">Minimize</span>
              </div>
            )}
          </button>
        </div>
      )}
    </motion.aside>
    </>
  );
};

export default AdminSidebar;
