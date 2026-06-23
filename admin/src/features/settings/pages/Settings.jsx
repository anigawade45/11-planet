import React, { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import useSettings from '../hooks/useSettings';
import WebsiteModulesCard from '../components/WebsiteModulesCard';
import AdminProfileCard from '../components/AdminProfileCard';
import SecurityCard from '../components/SecurityCard';
import AlertsCard from '../components/AlertsCard';
import DiagnosticsCard from '../components/DiagnosticsCard';

const Settings = () => {
  const {
    displayName,
    setDisplayName,
    email,
    setEmail,
    handleSaveAll,
    handleRunDiagnostics
  } = useSettings();

  useEffect(() => {
    document.title = "11-Planet | Content & Settings";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', 'Configure student-facing components, testimonial feeds, API tokens, and administrative profiles on 11-Planet.');
  }, []);

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-8 pb-10 content-settings-page"
      id="admin-settings-main"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="settings-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">Content & Settings</h1>
          <p className="text-muted-foreground italic mt-1">Manage client-facing modules, testimonials, and system configurations.</p>
        </div>
        <Button 
          onClick={handleSaveAll}
          className="rounded-xl h-11 px-6 bg-primary text-primary-foreground font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20"
          id="save-settings-btn"
        >
          Save All Changes
        </Button>
      </header>

      <div className="grid gap-6 lg:grid-cols-3" id="settings-grid">
        {/* Main Configuration Area */}
        <div className="lg:col-span-2 space-y-6" id="settings-left-panel">
          <WebsiteModulesCard />
          <AdminProfileCard 
            displayName={displayName}
            setDisplayName={setDisplayName}
            email={email}
            setEmail={setEmail}
          />
        </div>

        {/* Sidebar / Secondary Settings */}
        <div className="space-y-6" id="settings-right-panel">
          <SecurityCard />
          <AlertsCard />
          <DiagnosticsCard onRunDiagnostics={handleRunDiagnostics} />
        </div>
      </div>
    </motion.main>
  );
};

export default Settings;
