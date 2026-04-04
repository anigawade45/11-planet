import React from 'react';
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const StatusBadge = ({ status, className }) => {
  const getStatusStyles = (status) => {
    switch (status?.toLowerCase()) {
      case 'approved':
      case 'published':
        return 'bg-green-500/10 text-green-500 border-green-500/20 hover:bg-green-500/20';
      case 'pending':
      case 'under review':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20 hover:bg-amber-500/20';
      case 'rejected':
        return 'bg-red-500/10 text-red-500 border-red-500/20 hover:bg-red-500/20';
      default:
        return 'bg-slate-500/10 text-slate-500 border-slate-500/20 hover:bg-slate-500/20';
    }
  };

  return (
    <Badge 
      variant="outline" 
      className={cn("capitalize px-2 py-0.5 font-medium", getStatusStyles(status), className)}
    >
      {status || 'Unknown'}
    </Badge>
  );
};

export default StatusBadge;