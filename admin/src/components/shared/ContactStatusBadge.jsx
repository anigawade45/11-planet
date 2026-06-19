import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function ContactStatusBadge({ status, variant = 'table' }) {
  const isMobile = variant === 'mobile';
  
  if (status === 'contacted') {
    return (
      <Badge className={cn(
        "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-none font-black",
        isMobile 
          ? "px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit" 
          : "px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] rounded-lg"
      )}>
        Contacted
      </Badge>
    );
  }
  
  if (status === 'discarded') {
    return (
      <Badge className={cn(
        "bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400 border-none font-black",
        isMobile
          ? "px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit"
          : "px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] rounded-lg"
      )}>
        Discarded
      </Badge>
    );
  }

  // default / pending / not contacted
  return (
    <Badge className={cn(
      "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-none font-black",
      isMobile
        ? "px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit"
        : "px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.2)]"
    )}>
      Pending
    </Badge>
  );
}
