import React from 'react';
import { User, Mail, Phone, Layers, Calendar } from 'lucide-react';
import { formatDate } from '@/lib/utils';

const ServiceClientInfoCard = ({ submission }) => {
  return (
    <div className="unified-card p-6 space-y-4" id="service-client-info-card">
      <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
        Client Information
      </h3>
      
      <div className="space-y-4 text-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <User className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Client Name</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.clientName}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Mail className="w-4 h-4" />
          </div>
          <div className="min-w-0 w-full">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Email Address</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50 block truncate">{submission.clientEmail}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Phone className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Contact Number</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.clientContact || "N/A"}</span>
          </div>
        </div>

        {submission.companyName && (
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Company / Organization</span>
              <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.companyName}</span>
            </div>
          </div>
        )}

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Date of Request</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50">{formatDate(submission.createdAt)}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceClientInfoCard;
