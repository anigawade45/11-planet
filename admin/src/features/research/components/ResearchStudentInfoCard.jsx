import React from 'react';
import { User, Mail, Phone, Layers, Calendar } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { formatDate } from '@/lib/utils';

const ResearchStudentInfoCard = ({ submission }) => {
  return (
    <div className="unified-card p-6 space-y-4" id="research-student-info-card">
      <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
        Student Information
      </h3>
      
      <div className="space-y-4 text-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <User className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Full Name</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.fullName}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Mail className="w-4 h-4" />
          </div>
          <div className="min-w-0 w-full">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Email Address</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50 block truncate">{submission.email}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Phone className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Contact Number</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.contactNo || "N/A"}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Domain Group</span>
            <Badge variant="secondary" className="mt-0.5 px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary border-0 rounded-md">
              {submission.domain}
            </Badge>
          </div>
        </div>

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

export default ResearchStudentInfoCard;
