import React from 'react';
import { Settings as SettingsIcon, Bell, Lock, Globe, Shield, MessageSquare, Camera, Image as ImageIcon, Contact2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const Settings = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-700 pb-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Content & Settings</h1>
          <p className="text-muted-foreground italic mt-1">Manage client-facing modules, testimonials, and system configurations.</p>
        </div>
        <Button className="rounded-xl h-11 px-6 bg-primary text-primary-foreground font-black uppercase tracking-widest text-[10px] shadow-lg shadow-primary/20">
          Save All Changes
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Main Configuration Area */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Client-Side Module Controls */}
          <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-[50px] pointer-events-none" />
            <h3 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2">
              <Globe className="w-5 h-5 text-primary" />
              Website Modules
            </h3>
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <Badge className="bg-primary/10 text-primary border-none font-black text-[8px] uppercase tracking-widest">Active</Badge>
                </div>
                <h4 className="font-black text-sm uppercase tracking-wider mb-1">Testimonials</h4>
                <p className="text-[10px] text-muted-foreground font-medium">Manage student reviews and ratings displayed on the homepage.</p>
                <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Manage Reviews →</Button>
              </div>

              <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 text-pink-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Camera className="w-5 h-5" />
                  </div>
                  <Badge className="bg-primary/10 text-primary border-none font-black text-[8px] uppercase tracking-widest">Syncing</Badge>
                </div>
                <h4 className="font-black text-sm uppercase tracking-wider mb-1">Insta Updates</h4>
                <p className="text-[10px] text-muted-foreground font-medium">Configure Instagram API integration for the live updates gallery.</p>
                <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Configure API →</Button>
              </div>

              <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <ImageIcon className="w-5 h-5" />
                  </div>
                  <Badge className="bg-muted text-muted-foreground border-none font-black text-[8px] uppercase tracking-widest">Drafts</Badge>
                </div>
                <h4 className="font-black text-sm uppercase tracking-wider mb-1">Hero Banners</h4>
                <p className="text-[10px] text-muted-foreground font-medium">Update the primary carousel images and call-to-actions.</p>
                <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Edit Banners →</Button>
              </div>

              <div className="group p-5 rounded-2xl border border-border/50 bg-muted/30 hover:bg-muted/60 transition-all cursor-pointer">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Contact2 className="w-5 h-5" />
                  </div>
                  <Badge className="bg-primary/10 text-primary border-none font-black text-[8px] uppercase tracking-widest">Active</Badge>
                </div>
                <h4 className="font-black text-sm uppercase tracking-wider mb-1">Contact Info</h4>
                <p className="text-[10px] text-muted-foreground font-medium">Update global phone numbers, emails, and physical addresses.</p>
                <Button variant="link" className="px-0 mt-2 text-primary font-bold text-[10px] uppercase tracking-widest">Update Info →</Button>
              </div>
            </div>
          </div>

          {/* Core System Settings */}
          <div className="bg-card border border-border/50 rounded-3xl p-6 md:p-8 shadow-sm">
            <h3 className="text-lg font-black uppercase tracking-widest mb-6 flex items-center gap-2">
              <SettingsIcon className="w-5 h-5 text-primary" />
              Administrator Profile
            </h3>
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Admin Display Name</label>
                <Input defaultValue="Raj Nikam" className="h-12 rounded-xl bg-muted/30 border-border/50 focus:border-primary/50" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground ml-1">Notification Email</label>
                <Input defaultValue="raj@11planet.com" className="h-12 rounded-xl bg-muted/30 border-border/50 focus:border-primary/50" />
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar / Secondary Settings */}
        <div className="space-y-6">
          <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-sm hover:border-primary/30 transition-colors cursor-pointer group">
            <Shield className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
            <h4 className="text-sm font-black uppercase tracking-wider mb-2">Security & Access</h4>
            <p className="text-xs text-muted-foreground leading-relaxed mb-4">Update password, manage 2FA settings, and review active login sessions across devices.</p>
            <div className="w-full h-1 bg-muted rounded-full overflow-hidden">
              <div className="w-3/4 h-full bg-emerald-500 rounded-full" />
            </div>
            <p className="text-[8px] font-black uppercase tracking-widest text-emerald-500 mt-2 text-right">High Security</p>
          </div>

          <div className="bg-card border border-border/50 rounded-3xl p-6 shadow-sm hover:border-primary/30 transition-colors cursor-pointer group">
            <Bell className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-4" />
            <h4 className="text-sm font-black uppercase tracking-wider mb-2">Alert Preferences</h4>
            <p className="text-xs text-muted-foreground leading-relaxed">Configure which system events trigger email or push notifications (e.g. New User, New Project).</p>
          </div>

          <div className="bg-primary/5 border border-primary/20 rounded-3xl p-6 shadow-sm">
            <h4 className="text-sm font-black uppercase tracking-wider text-primary mb-2">Platform Status</h4>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-foreground">API Services Online</span>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              <span className="text-[10px] font-bold text-foreground">Database Connected</span>
            </div>
            <Button variant="outline" className="w-full rounded-xl border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground text-[10px] font-black uppercase tracking-widest h-10">
              Run Diagnostics
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
