import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { Edit, Trash2 } from 'lucide-react';

const CourseMobileGrid = ({
  data,
  loading,
  onEdit,
  onDelete
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3 w-full p-4 animate-pulse" id="courses-mobile-skeleton">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-background border border-border/45 rounded-xl p-3 flex flex-col justify-between space-y-3">
            <div className="w-full h-28 rounded-lg bg-muted dark:bg-white/10" />
            <div className="space-y-2">
              <div className="h-3.5 w-3/4 bg-muted dark:bg-white/10 rounded" />
              <div className="h-2 w-1/2 bg-muted dark:bg-white/10 rounded" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3 w-full p-4" id="courses-mobile-grid">
      {data.map(row => (
        <div key={row._id} className="bg-background border border-border/50 rounded-xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
          <div className="flex flex-col gap-2 mb-3">
            <img 
              src={row.posterUrl || "https://via.placeholder.com/150"} 
              alt={row.title} 
              className="w-full h-28 rounded-lg object-cover bg-muted border border-border" 
            />
            <div>
              <div className="flex justify-between items-start gap-1">
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider font-bold">{row.domain}</span>
                <StatusBadge status={row.status || 'Draft'} variant="mobile" />
              </div>
              <p className="font-extrabold text-sm text-foreground leading-tight line-clamp-2 mt-0.5">{row.title}</p>
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs font-semibold text-foreground">
                  {row.basePrice == 0 ? 'Free' : `₹${row.discountedPrice}`}
                </span>
                <Badge variant="outline" className="text-[9px] px-2 py-0.5 rounded-full">{row.level}</Badge>
              </div>
            </div>
          </div>
          <div className="flex gap-2 mt-auto pt-2 border-t border-border/50">
            <Button 
              variant="outline" 
              className="flex-1 h-8 text-[10px] font-black uppercase border-primary/20 text-primary hover:bg-primary/5 rounded-lg" 
              onClick={() => onEdit(row)}
            >
              <Edit className="w-3.5 h-3.5 mr-1" /> Edit
            </Button>
            <Button 
              variant="outline" 
              className="h-8 w-8 p-0 border-rose-500/20 text-rose-500 hover:bg-rose-500/10 rounded-lg shrink-0" 
              onClick={() => onDelete(row._id)}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CourseMobileGrid;
