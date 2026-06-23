import React, { useEffect } from 'react';
import '../css/Dashboard.css';

import { motion } from 'framer-motion';
import { Database } from 'lucide-react';
import StatCard from '@/components/shared/StatCard';
import { Button } from '@/components/ui/button';

// Refactored Dashboard Feature Elements
import useDashboardData from '../hooks/useDashboardData';
import DashboardSkeleton from '../components/DashboardSkeleton';
import TelemetryChart from '../components/TelemetryChart';
import LatestReleases from '../components/LatestReleases';

const Dashboard = () => {
  // Leverage custom telemetry hook
  const { isLoading, stats, activityData, recentItems, syncData } = useDashboardData();

  useEffect(() => {
    // SEO setup on mount
    document.title = "11-Planet | Admin Dashboard";
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', 'Real-time administrative telemetry, stats, and course/internship operations.');
    }
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (isLoading) {
    return <DashboardSkeleton />;
  }

  return (
    <motion.main
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 md:space-y-12 pb-20"
      id="admin-dashboard-main"
    >
      {/* Header Section */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="dashboard-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">Admin Dashboard</h1>
          <p className="text-muted-foreground italic mt-1">Real-time platform telemetry & operations.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 w-fit rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">System Online</span>
          </div>
          <Button 
            className="flex-1 sm:flex-none rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all"
            onClick={syncData}
            id="dashboard-sync-btn"
          >
            <Database className="w-4 h-4 mr-2" />
            Sync Data
          </Button>
        </div>
      </header>

      {/* Stats Grid - 2 columns on mobile, 4 on desktop */}
      <section aria-label="System Metrics" id="dashboard-metrics-section">
        <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 lg:gap-8">
          {stats.map((stat) => (
            <StatCard 
              key={stat.title} 
              {...stat} 
              id={`stat-card-${stat.title.toLowerCase().replace(/ /g, '-')}`}
            />
          ))}
        </motion.div>
      </section>

      {/* Analytics Visualizations Section */}
      <section aria-label="Platform Telemetry" id="dashboard-telemetry-section">
        <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
          <TelemetryChart activityData={activityData} />
        </motion.div>
      </section>

      {/* Dynamic Data Widgets */}
      <section aria-label="Recent Releases" id="dashboard-releases-section">
        <div className="grid grid-cols-1 gap-6 md:gap-8 items-start">
          <LatestReleases recentItems={recentItems} itemVariants={itemVariants} />
        </div>
      </section>
    </motion.main>
  );
};

export default Dashboard;
