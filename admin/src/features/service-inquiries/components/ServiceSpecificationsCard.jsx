import React from 'react';
import { DollarSign, Clock } from 'lucide-react';

const ServiceSpecificationsCard = ({ serviceTitle, budgetRange, timeline }) => {
  return (
    <div className="unified-card p-6 space-y-4" id="service-specifications-card">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
        Selected Service & Specifications
      </span>
      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
          {serviceTitle}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="flex items-center gap-3 bg-muted/30 p-3.5 rounded-xl border border-border/50">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <DollarSign className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Budget Estimate</span>
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">{budgetRange || "Not Specified"}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-muted/30 p-3.5 rounded-xl border border-border/50">
            <div className="p-2 bg-primary/10 rounded-lg text-primary">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Expected Timeline</span>
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">{timeline || "Not Specified"}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSpecificationsCard;
