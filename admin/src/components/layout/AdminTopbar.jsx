import React from 'react';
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

const AdminTopbar = () => {
  const { adminUser, logout } = useAdminAuth();

  return (
    <header className="h-16 bg-white/80 dark:bg-dsb-1/80 backdrop-blur-xl border-b border-border sticky top-0 z-40 flex items-center justify-between px-6 shadow-sm">
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" className="md:hidden">
          <Menu className="w-5 h-5" />
        </Button>
        <nav className="hidden sm:flex" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-muted-foreground font-medium">
            <li>Admin</li>
            <li>/</li>
            <li className="text-foreground">Dashboard</li>
          </ol>
        </nav>
      </div>

      <div className="flex items-center gap-3">
        {/* Notifications */}
        <Button variant="ghost" size="icon" className="relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <Badge className="absolute -top-1 -right-1 w-4 h-4 flex items-center justify-center p-0 bg-destructive text-destructive-foreground border-none">
            3
          </Badge>
        </Button>

        <div className="h-6 w-px bg-border mx-2" />

        {/* User Account */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative flex items-center gap-3 pl-2 pr-4 h-10 rounded-full hover:bg-muted/50 transition-all">
              <div className="w-8 h-8 rounded-full bg-linear-to-br from-afb to-bs flex items-center justify-center shadow-md">
                <span className="text-xs font-bold text-white uppercase">
                  {adminUser?.name?.substring(0, 2) || 'AD'}
                </span>
              </div>
              <div className="hidden sm:flex flex-col items-start leading-none gap-1">
                <span className="text-sm font-semibold">{adminUser?.name || 'Admin'}</span>
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">Manager</span>
              </div>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56" align="end" sideOffset={8}>
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>
              <User className="w-4 h-4 mr-2" />
              Profile
            </DropdownMenuItem>
            <DropdownMenuItem>
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive" onClick={logout}>
              <LogOut className="w-4 h-4 mr-2" />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
};

export default AdminTopbar;
