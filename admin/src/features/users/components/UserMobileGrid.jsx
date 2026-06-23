import React from 'react';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { getUserInitials } from '@/lib/utils';

const UserMobileGrid = ({ users, handleView }) => {
  return (
    <div className="grid grid-cols-2 md:hidden gap-3 w-full">
      {users.map(user => (
        <div key={user.id} className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-primary/30 transition-all">
          <div>
            <div className="flex flex-col gap-2 mb-3">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-[10px] text-primary shrink-0 mb-1">
                {getUserInitials(user.name)}
              </div>
              <div className="min-w-0 w-full">
                <p className="font-black text-foreground text-xs leading-tight wrap-break-word">{user.name}</p>
                <p className="text-[8px] text-muted-foreground uppercase font-black break-all leading-tight mt-0.5">{user.email}</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-4">
              <StatusBadge status={user.status || 'Active'} variant="mobile" />
            </div>
          </div>

          <div className="pt-3 border-t border-border/50">
            <Button
              variant="outline"
              onClick={() => handleView(user)}
              className="w-full h-8 text-[9px] font-black uppercase tracking-[0.2em] border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-lg"
            >
              Manage
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserMobileGrid;
