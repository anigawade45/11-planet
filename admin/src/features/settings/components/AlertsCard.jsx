import React from 'react';
import { Bell } from 'lucide-react';

const AlertsCard = () => {
  return (
    <div className="unified-card p-6 cursor-pointer group" id="alerts-card">
      <Bell className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
      <h4 className="text-sm font-black uppercase tracking-wider mb-2">Alert Preferences</h4>
      <p className="text-xs text-muted-foreground leading-relaxed">Configure which system events trigger email or push notifications (e.g. New User, New Project).</p>
    </div>
  );
};

export default AlertsCard;
