import React from 'react';
import { Settings as SettingsIcon } from 'lucide-react';
import { Input } from '@/components/ui/input';

const AdminProfileCard = ({ displayName, setDisplayName, email, setEmail }) => {
  return (
    <div className="unified-card p-6 md:p-8" id="admin-profile-card">
      <h3 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2">
        <SettingsIcon className="w-5 h-5 text-primary" />
        Administrator Profile
      </h3>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Admin Display Name</label>
          <Input 
            value={displayName} 
            onChange={(e) => setDisplayName(e.target.value)}
            className="h-12 rounded-xl bg-muted/30 border-border/50 focus:border-primary/50 text-slate-900 dark:text-slate-50" 
            id="admin-display-name-input" 
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Notification Email</label>
          <Input 
            value={email} 
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 rounded-xl bg-muted/30 border-border/50 focus:border-primary/50 text-slate-900 dark:text-slate-50" 
            id="admin-notification-email-input" 
          />
        </div>
      </div>
    </div>
  );
};

export default AdminProfileCard;
