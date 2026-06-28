import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { Edit, Trash2, Eye } from 'lucide-react';
import { getAvatarInfo } from '../utils/employeeUtils';
import { cn } from '@/lib/utils';

const EmployeeMobileGrid = ({
  data,
  loading,
  onView,
  onEdit,
  onDelete
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3 w-full p-4 animate-pulse" id="employee-mobile-skeleton">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-background border border-border/45 rounded-xl p-4 flex flex-col justify-between space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-muted dark:bg-white/10" />
              <div className="space-y-2 flex-1">
                <div className="h-3.5 w-3/4 bg-muted dark:bg-white/10 rounded" />
                <div className="h-2.5 w-1/2 bg-muted dark:bg-white/10 rounded" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="h-2 w-full bg-muted dark:bg-white/10 rounded" />
              <div className="h-2 w-5/6 bg-muted dark:bg-white/10 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="md:hidden p-8 text-center text-muted-foreground/60 font-black uppercase tracking-widest text-xs italic">
        No records in the current orbit
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3 w-full p-4" id="employee-mobile-grid">
      {data.map(row => {
        const { initials, gradientClass } = getAvatarInfo(row.name);
        return (
          <div key={row._id || row.id} className="bg-background border border-border/50 rounded-xl p-4 flex flex-col justify-between shadow-xs hover:shadow-md transition-shadow">
            <div className="flex flex-col gap-3 mb-3">
              <div className="flex items-center gap-3">
                <div className={cn("w-11 h-11 rounded-full flex items-center justify-center font-bold text-xs border bg-linear-to-br select-none", gradientClass)}>
                  {initials}
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-muted-foreground font-mono">{row.employeeId}</span>
                    <StatusBadge status={row.status || 'Active'} variant="mobile" />
                  </div>
                  <p className="font-extrabold text-sm text-foreground leading-tight mt-0.5">{row.name}</p>
                </div>
              </div>
              
              <div className="space-y-1.5 text-xs text-muted-foreground pt-1 border-t border-border/20">
                <div className="flex justify-between">
                  <span className="font-bold text-[10px] uppercase tracking-wider">Domain</span>
                  <Badge variant="outline" className="text-[9px] px-2 py-0.5 rounded-md bg-muted/30 border-border">{row.domain}</Badge>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[10px] uppercase tracking-wider">Mobile</span>
                  <span className="text-foreground">{row.mobile}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-bold text-[10px] uppercase tracking-wider">Email</span>
                  <span className="text-foreground truncate max-w-[150px]">{row.email}</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 mt-auto pt-2 border-t border-border/50">
              <Button
                variant="outline"
                className="flex-1 h-8 text-[10px] font-black uppercase border-emerald-500/20 text-emerald-500 hover:bg-emerald-500/5 rounded-lg flex items-center justify-center gap-1"
                onClick={() => onView(row)}
              >
                <Eye className="w-3.5 h-3.5" /> Details
              </Button>
              <Button
                variant="outline"
                className="flex-1 h-8 text-[10px] font-black uppercase border-primary/20 text-primary hover:bg-primary/5 rounded-lg flex items-center justify-center gap-1"
                onClick={() => onEdit(row)}
              >
                <Edit className="w-3.5 h-3.5" /> Edit
              </Button>
              <Button
                variant="outline"
                className="h-8 w-8 p-0 border-rose-500/20 text-rose-500 hover:bg-rose-500/10 rounded-lg shrink-0 flex items-center justify-center"
                onClick={() => onDelete(row._id || row.id)}
              >
                <Trash2 className="w-3.5 h-3.5" />
              </Button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default EmployeeMobileGrid;
