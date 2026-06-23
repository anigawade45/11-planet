import React from 'react';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { User, Mail, Phone, Check, X } from 'lucide-react';

const InternshipEnrollmentMobileGrid = ({
  data,
  loading,
  onOpenAction
}) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 md:hidden gap-4 p-4 animate-pulse" id="enrollments-mobile-skeleton">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="bg-background border border-border/45 rounded-xl p-4 flex flex-col justify-between space-y-3">
            <div className="flex gap-3">
              <div className="w-12 h-12 rounded-lg bg-muted dark:bg-white/10 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="h-3.5 w-3/4 bg-muted dark:bg-white/10 rounded" />
                <div className="h-2.5 w-1/2 bg-muted dark:bg-white/10 rounded" />
              </div>
            </div>
            <div className="bg-muted/10 rounded-xl p-3 border border-border/30 space-y-2">
              <div className="h-3 w-1/3 bg-muted dark:bg-white/10 rounded" />
              <div className="h-3 w-2/3 bg-muted dark:bg-white/10 rounded" />
            </div>
            <div className="flex justify-between items-center">
              <div className="h-3 w-1/4 bg-muted dark:bg-white/10 rounded" />
              <div className="h-6 w-16 bg-muted dark:bg-white/10 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:hidden gap-4 p-4" id="enrollments-mobile-grid">
      {data.map(row => {
        const internship = row.internshipId;
        return (
          <div key={row._id} className="bg-background border border-border/60 rounded-xl p-4 flex flex-col justify-between shadow-xs hover:border-primary/20 transition-all">
            <div className="flex gap-3 mb-3">
              {internship && (
                <img
                  src={internship.posterUrl || "https://via.placeholder.com/150"}
                  alt={internship.role}
                  className="w-12 h-12 rounded-lg object-cover shrink-0 bg-muted border border-border"
                />
              )}
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm text-foreground leading-tight truncate">{internship?.role || 'Unknown Internship'}</p>
                <p className="text-[10px] text-muted-foreground uppercase mt-0.5">{internship?.domain}</p>
              </div>
            </div>

            <div className="bg-muted/30 rounded-xl p-3 border border-border/40 space-y-2 mb-3">
              <div className="flex items-center gap-2 text-xs font-bold text-foreground">
                <User className="w-3.5 h-3.5 text-muted-foreground" /> {row.studentId?.fullName || row.fullName}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Mail className="w-3.5 h-3.5 text-muted-foreground" /> {row.studentId?.email || row.email}
              </div>
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <Phone className="w-3.5 h-3.5 text-muted-foreground" /> {row.studentId?.contactNo || row.phone}
              </div>
            </div>

            <div className="flex justify-between items-center mb-3">
              <span className="text-[10px] text-muted-foreground font-semibold">Applied: {new Date(row.createdAt).toLocaleDateString()}</span>
              <StatusBadge status={row.status || 'Pending'} variant="mobile" />
            </div>

            {row.adminNotes && (
              <div className="mb-3 p-2.5 bg-primary/5 rounded-lg border border-primary/10 text-xs text-muted-foreground font-semibold">
                <span className="font-black text-[9px] text-primary uppercase block mb-0.5">Admin Remarks:</span>
                {row.adminNotes}
              </div>
            )}

            <div className="flex gap-2 pt-2 border-t border-border/40 mt-1">
              {row.status === 'Pending' ? (
                <>
                  <Button
                    variant="outline"
                    className="flex-1 h-8 text-xs font-bold border-emerald-500/20 text-emerald-600 hover:bg-emerald-500/10 rounded-lg p-0"
                    onClick={() => onOpenAction(row, 'Approved')}
                  >
                    <Check className="w-3.5 h-3.5 mr-1" /> Approve
                  </Button>
                  <Button
                    variant="outline"
                    className="flex-1 h-8 text-xs font-bold border-rose-500/20 text-rose-500 hover:bg-rose-500/10 rounded-lg p-0"
                    onClick={() => onOpenAction(row, 'Rejected')}
                  >
                    <X className="w-3.5 h-3.5 mr-1" /> Decline
                  </Button>
                </>
              ) : (
                <Button
                  variant="outline"
                  className="w-full h-8 text-xs font-semibold rounded-lg"
                  onClick={() => onOpenAction(row, row.status === 'Approved' ? 'Rejected' : 'Approved')}
                >
                  Change Status
                </Button>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default InternshipEnrollmentMobileGrid;
