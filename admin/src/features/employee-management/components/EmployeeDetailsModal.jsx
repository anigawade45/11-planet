import React from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { getAvatarInfo } from '../utils/employeeUtils';
import StatusBadge from '@/components/shared/StatusBadge';
import { cn } from '@/lib/utils';
import { Calendar, Mail, Phone, ShieldCheck, Briefcase, Bookmark } from 'lucide-react';

const EmployeeDetailsModal = ({ open, onClose, employee }) => {
  if (!employee) return null;

  const { initials, gradientClass } = getAvatarInfo(employee.name);

  return (
    <Dialog open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <DialogContent className="sm:max-w-2xl border border-border rounded-xl bg-background text-slate-900 dark:text-slate-50 overflow-y-auto max-h-[90vh]">
        <DialogHeader className="mb-6 mt-2">
          <DialogTitle className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-50">
            Employee Profile
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            Complete details and settings for this employee record.
          </DialogDescription>
        </DialogHeader>

        {/* Profile Card Header */}
        <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-2xl bg-muted/40 border border-border/50 mb-6">
          <div className={cn("w-20 h-20 rounded-full flex items-center justify-center font-black text-2xl tracking-widest border-2 shadow-md bg-linear-to-br select-none shrink-0", gradientClass)}>
            {initials}
          </div>
          <div className="text-center sm:text-left space-y-1 flex-1">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-slate-50">{employee.name}</h3>
              <StatusBadge status={employee.status || 'Active'} />
            </div>
            <p className="font-mono text-xs text-muted-foreground uppercase tracking-widest">{employee.employeeId}</p>
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-muted/20">
            <Bookmark className="w-5 h-5 text-indigo-500 shrink-0" />
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Domain / Department</p>
              <p className="text-sm font-bold text-foreground mt-0.5">{employee.domain}</p>
            </div>
          </div>


          <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-muted/20">
            <Mail className="w-5 h-5 text-emerald-500 shrink-0" />
            <div className="overflow-hidden">
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Email Address</p>
              <p className="text-sm font-bold text-foreground mt-0.5 truncate" title={employee.email}>{employee.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-muted/20">
            <Phone className="w-5 h-5 text-pink-500 shrink-0" />
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Mobile Number</p>
              <p className="text-sm font-bold text-foreground mt-0.5">{employee.mobile}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-muted/20">
            <Calendar className="w-5 h-5 text-violet-500 shrink-0" />
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Date of Birth (DOB)</p>
              <p className="text-sm font-bold text-foreground mt-0.5">
                {employee.dob ? new Date(employee.dob).toLocaleDateString(undefined, { dateStyle: 'long' }) : 'N/A'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-4 rounded-xl border border-border bg-muted/20">
            <Calendar className="w-5 h-5 text-amber-500 shrink-0" />
            <div>
              <p className="text-[10px] uppercase font-bold text-muted-foreground tracking-wider">Date of Joining</p>
              <p className="text-sm font-bold text-foreground mt-0.5">
                {employee.dateOfJoining ? new Date(employee.dateOfJoining).toLocaleDateString(undefined, { dateStyle: 'long' }) : 'N/A'}
              </p>
            </div>
          </div>
        </div>

        <DialogFooter className="mt-8 pt-4 border-t border-border">
          <Button onClick={onClose} className="h-11 px-6 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold">
            Close Profile
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EmployeeDetailsModal;
