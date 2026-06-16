import React from 'react';
import '@/styles/layout/AdminTopbar.css';

import { Bell, LogOut, Menu, User, Settings } from 'lucide-react';
import { useAdminAuth } from '@/context/AdminAuthContext';
import { 
  DropdownMenu, 
  DropdownMenuContent, 
  DropdownMenuItem, 
  DropdownMenuLabel, 
  DropdownMenuSeparator, 
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import ThemeToggle from '@/components/ui/ThemeToggle';
import { useLayout } from '@/context/LayoutContext';

const AdminTopbar = () => {
  const { adminUser, logout } = useAdminAuth();
  const { toggleMobileMenu } = useLayout();

  return (
    <header className="h-20 bg-background/60 dark:bg-dsb-1/60 backdrop-blur-2xl border-b border-border/50 sticky top-0 z-40 w-full flex items-center justify-between px-8 transition-colors duration-500 whitespace-nowrap">
      <div className="flex items-center gap-6">
        <Button 
          variant="ghost" 
          size="icon" 
          className="md:hidden text-foreground"
          onClick={toggleMobileMenu}
        >
          <Menu className="w-6 h-6" />
        </Button>
        <nav className="hidden sm:flex" aria-label="Breadcrumb">
          <ol className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-muted-foreground/60">
            <li>Admin</li>
            <li className="text-muted-foreground/30">/</li>
            <li className="text-foreground dark:text-cs">Dashboard</li>
          </ol>
        </nav>
      </div>

      <div className="flex items-center gap-4">
        <ThemeToggle />
        
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative group hover:bg-primary/5 transition-all w-11 h-11 rounded-xl border border-transparent hover:border-primary/20">
          <Bell className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
          <Badge className="absolute top-2 right-2 w-4 h-4 flex items-center justify-center p-0 bg-neon-cyan text-dsb-1 text-[10px] font-black border-2 border-background shadow-lg">
            3
          </Badge>
        </Button>

        <div className="h-8 w-px bg-border/40 mx-2" />

        {/* Ultra-Premium User Command Center */}
        <DropdownMenu>
<<<<<<< HEAD
          <DropdownMenuTrigger asChild>
            <div className="relative flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full hover:bg-white/5 dark:hover:bg-white-[0.02] transition-all border border-transparent hover:border-border/30 group outline-none cursor-pointer">
              <div className="relative">
                <div className="w-10 h-10 rounded-full bg-linear-to-br from-dsb-2 via-primary to-neon-cyan p-[2px] shadow-[0_0_15px_rgba(0,224,255,0.2)] group-hover:shadow-[0_0_20px_rgba(0,224,255,0.4)] transition-all">
                  <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                    <span className="text-xs font-black text-foreground uppercase tracking-widest text-gradient-white">
                      {adminUser?.name?.substring(0, 2) || 'AD'}
                    </span>
                  </div>
=======
          <DropdownMenuTrigger className="relative flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full hover:bg-white/5 dark:hover:bg-white-[0.02] transition-all border border-transparent hover:border-border/30 group outline-none cursor-pointer">
            <div className="relative">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-dsb-2 via-primary to-neon-cyan p-[2px] shadow-[0_0_15px_rgba(0,224,255,0.2)] group-hover:shadow-[0_0_20px_rgba(0,224,255,0.4)] transition-all">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center overflow-hidden">
                  <span className="text-xs font-black text-foreground uppercase tracking-widest text-gradient-white">
                    {adminUser?.name?.substring(0, 2) || 'AD'}
                  </span>
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
                </div>
              </div>
<<<<<<< HEAD
              <div className="hidden sm:flex flex-col items-start leading-none gap-0.5 mt-0.5">
                <span className="text-sm font-black text-foreground uppercase tracking-tight">{adminUser?.name || 'Admin'}</span>
                <span className="text-[9px] text-muted-foreground/80 uppercase tracking-[0.3em] font-bold">Workspace Master</span>
              </div>
=======
              {/* Active Indicator */}
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-background shadow-[0_0_10px_rgba(16,185,129,0.5)]"></span>
            </div>
            <div className="hidden sm:flex flex-col items-start leading-none gap-0.5 mt-0.5">
              <span className="text-sm font-black text-foreground uppercase tracking-tight">{adminUser?.name || 'Admin'}</span>
              <span className="text-[9px] text-muted-foreground/80 uppercase tracking-[0.3em] font-bold">Workspace Master</span>
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
            </div>
          </DropdownMenuTrigger>
          
          <DropdownMenuContent 
            className="w-72 mt-2 p-3 rounded-3xl bg-white/90 dark:bg-[#031525]/80 backdrop-blur-3xl border border-border/30 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.3)] dark:shadow-[0_20px_60px_-15px_rgba(0,224,255,0.1)] overflow-hidden" 
            align="end" 
            sideOffset={8}
          >
            {/* Header/Info Section */}
            <div className="px-2 py-4 flex flex-col items-center justify-center text-center relative overflow-hidden rounded-2xl bg-muted/30 dark:bg-white/5 border border-white/5 mb-2">
              <div className="absolute inset-0 bg-grid opacity-10 pointer-events-none" />
              <div className="w-14 h-14 rounded-full bg-linear-to-br from-dsb-2 to-primary flex items-center justify-center shadow-lg mb-3">
                 <span className="text-lg font-black text-white uppercase tracking-widest">
                  {adminUser?.name?.substring(0, 2) || 'AD'}
                </span>
              </div>
              <p className="text-base font-black text-foreground uppercase tracking-tight relative z-10">{adminUser?.name || 'System Admin'}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-widest mt-1 relative z-10">{adminUser?.email || 'admin@11-planet.com'}</p>
              <Badge className="mt-3 bg-neon-cyan/10 text-neon-cyan border-none text-[9px] tracking-[0.3em] uppercase py-0.5 shadow-none relative z-10">Active Session</Badge>
            </div>

            <DropdownMenuSeparator className="bg-border/30 my-2" />
            
            {/* Action Items */}
            <div className="space-y-1">
              <DropdownMenuItem className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer hover:bg-primary/10 data-[highlighted]:bg-primary/10 transition-colors group">
                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <User className="w-4 h-4" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-foreground/80 group-hover:text-primary transition-colors">Profile Settings</span>
              </DropdownMenuItem>
              <DropdownMenuItem className="flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer hover:bg-primary/10 data-[highlighted]:bg-primary/10 transition-colors group">
                <div className="w-8 h-8 rounded-full bg-primary/5 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Settings className="w-4 h-4" />
                </div>
                <span className="text-xs font-black uppercase tracking-widest text-foreground/80 group-hover:text-primary transition-colors">System Preferences</span>
              </DropdownMenuItem>
            </div>

            <DropdownMenuSeparator className="bg-border/30 my-2" />
            
            {/* Sign Out Action */}
            <div className="p-1">
              <DropdownMenuItem 
                className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl cursor-pointer bg-rose-500/5 hover:bg-rose-500/15 data-[highlighted]:bg-rose-500/15 text-rose-500 group transition-all duration-300 relative overflow-hidden"
                onClick={logout}
              >
                <div className="absolute inset-0 w-0 bg-linear-to-r from-rose-500/20 to-transparent group-hover:w-full transition-all duration-500 ease-out z-0" />
                <span className="text-xs font-black uppercase tracking-[0.2em] relative z-10">Sign Out Securely</span>
                <LogOut className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform" />
              </DropdownMenuItem>
            </div>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default AdminTopbar;
