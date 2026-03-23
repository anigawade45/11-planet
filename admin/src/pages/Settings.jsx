import React from 'react';
import { Settings as SettingsIcon, Bell, Lock, Globe, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Settings = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-muted-foreground italic">Manage your admin preferences and system configurations.</p>
      </div>

      <div className="grid gap-6 max-w-4xl">
        {/* Profile Settings */}
        <div className="bg-card border border-border rounded-[32px] p-8 shadow-sm">
          <div className="flex items-center gap-3 mb-6">
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <SettingsIcon className="w-5 h-5" />
            </div>
            <h3 className="text-xl font-bold">General Settings</h3>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Admin Display Name</label>
              <Input placeholder="Raj Nikam" className="h-12 rounded-xl bg-muted/30" />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground ml-1">Email for Notifications</label>
              <Input placeholder="raj@11planet.com" className="h-12 rounded-xl bg-muted/30" />
            </div>
          </div>
          <Button className="mt-6 h-12 px-8 rounded-xl font-bold shadow-lg shadow-primary/20">Save Changes</Button>
        </div>

        {/* Other sections (Notifications, Security, etc.) */}
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="bg-card border border-border rounded-[32px] p-8 shadow-sm hover:border-primary/30 transition-colors cursor-pointer group">
            <Bell className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
            <h4 className="text-lg font-bold">Notifications</h4>
            <p className="text-sm text-muted-foreground">Configure email and system alert triggers.</p>
          </div>
          <div className="bg-card border border-border rounded-[32px] p-8 shadow-sm hover:border-primary/30 transition-colors cursor-pointer group">
            <Lock className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
            <h4 className="text-lg font-bold">Security</h4>
            <p className="text-sm text-muted-foreground">Update password and manage 2FA settings.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
