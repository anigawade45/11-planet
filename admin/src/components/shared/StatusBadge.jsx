import React from 'react';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

export default function StatusBadge({ status, variant = 'table' }) {
  const isMobile = variant === 'mobile';
  const normStatus = status?.toLowerCase() || '';

  // Positive state (green)
  if (normStatus === 'published' || normStatus === 'active' || normStatus === 'open' || normStatus === 'approved') {
    return (
      <Badge className={cn(
        "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-none font-black",
        isMobile
          ? "px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit"
          : "rounded-full px-3 tracking-wide"
      )}>
        {status}
      </Badge>
    );
  }

  // Pending/Draft state (amber)
  if (normStatus === 'draft' || normStatus === 'pending') {
    return (
      <Badge className={cn(
        "bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-none font-black",
        isMobile
          ? "px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit"
          : "rounded-full px-3 tracking-wide"
      )}>
        {status}
      </Badge>
    );
  }

  // Warning/Closed state (rose/red)
  return (
    <Badge className={cn(
      "bg-rose-500/10 text-rose-600 dark:bg-rose-500/20 dark:text-rose-400 border-none font-black",
      isMobile
        ? "px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit"
        : "rounded-full px-3 tracking-wide"
    )}>
      {status}
    </Badge>
  );
}
