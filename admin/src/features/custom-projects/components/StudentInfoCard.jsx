import React from 'react';
import { User, Mail, Phone } from 'lucide-react';

const StudentInfoCard = ({ studentIndex, name, email, phone }) => {
  return (
    <div className="unified-card p-6 space-y-4" id={`custom-project-student${studentIndex}-card`}>
      <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
        Student {studentIndex} Information
      </h3>
      
      <div className="space-y-4 text-sm">
        {/* Name */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <User className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Full Name</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50">{name || "N/A"}</span>
          </div>
        </div>

        {/* Email */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Mail className="w-4 h-4" />
          </div>
          <div className="min-w-0 w-full">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Email Address</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50 block truncate" title={email}>{email || "N/A"}</span>
          </div>
        </div>

        {/* Phone */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
            <Phone className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Contact Number</span>
            <span className="font-semibold text-slate-900 dark:text-slate-50">{phone || "N/A"}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentInfoCard;
