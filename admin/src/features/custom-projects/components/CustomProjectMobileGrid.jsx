import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Phone, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import ContactStatusBadge from '@/components/shared/ContactStatusBadge';

const CustomProjectMobileGrid = ({ data, onViewDetails }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3 w-full" id="custom-projects-mobile-grid">
      {data.map(item => (
        <div key={item._id} className="bg-background border border-border/50 rounded-2xl p-3 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-primary/30 transition-all">
          <div>
            <div className="flex flex-col items-start gap-2 mb-2">
              <span className="font-black text-foreground text-xs leading-tight break-words">{item.student1Name}</span>
              <ContactStatusBadge status={item.contactStatus} variant="mobile" />
            </div>

            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-md font-bold text-[8px] uppercase tracking-widest mb-2 block w-fit break-words max-w-full">
              {item.domain}
            </Badge>
            
            <p className="text-[10px] font-medium text-muted-foreground line-clamp-4 mb-2 leading-relaxed">
              {item.projectIdea}
            </p>
          </div>

          <div className="pt-2 border-t border-border/50 space-y-2 mt-auto">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-1.5">
                <Phone className="w-3 h-3 text-primary shrink-0" />
                <span className="font-bold text-foreground/80 text-[10px] break-all">{item.student1Contact || "N/A"}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3 h-3 text-primary shrink-0" />
                <span className="font-bold text-foreground/80 text-[10px]">{formatDate(item.createdAt)}</span>
              </div>
            </div>

            <Button 
              variant="outline" 
              onClick={() => onViewDetails(item)}
              className="w-full h-8 text-[9px] font-black uppercase tracking-[0.2em] border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-lg mt-1"
            >
              View
            </Button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CustomProjectMobileGrid;
