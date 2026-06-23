import React from 'react';
import DataTable from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { User, Mail, Phone, Calendar, MessageSquare, Check, X } from 'lucide-react';

const InternshipEnrollmentTable = ({
  data,
  loading,
  onOpenAction
}) => {
  const columns = [
    {
      key: 'internship',
      label: 'Internship Role',
      render: (row) => {
        const internship = row.internshipId;
        return internship ? (
          <div className="flex items-center gap-3">
            <img
              src={internship.posterUrl || "https://via.placeholder.com/150"}
              alt={internship.role}
              className="w-10 h-10 rounded-lg object-cover bg-muted border border-border"
            />
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-50 line-clamp-1 max-w-[200px]" title={internship.role}>
                {internship.role}
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{internship.domain}</span>
            </div>
          </div>
        ) : (
          <span className="text-muted-foreground italic">Internship unavailable</span>
        );
      }
    },
    {
      key: 'student',
      label: 'Applicant Details',
      render: (row) => {
        const student = row.studentId || {};
        const name = student.fullName || row.fullName;
        const email = student.email || row.email;
        const phone = student.contactNo || row.phone;
        const isProfileSynced = !!row.studentId;

        return (
          <div className="flex flex-col max-w-[220px] min-w-0">
            <span className="font-bold text-slate-900 dark:text-slate-50 flex items-center gap-1.5 truncate" title={name}>
              <User className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <span className="truncate max-w-[120px]">{name}</span>
              {isProfileSynced && (
                <span className="text-[8px] font-black uppercase tracking-wider bg-violet-500/10 text-violet-500 border border-violet-500/25 px-1.5 py-0.5 rounded-sm shrink-0">
                  Synced
                </span>
              )}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1.5 mt-0.5 truncate" title={email}>
              <Mail className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <span className="truncate max-w-[180px]">{email}</span>
            </span>
            <span className="text-[10px] text-muted-foreground/80 flex items-center gap-1.5 mt-0.5 truncate" title={phone}>
              <Phone className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
              <span className="truncate max-w-[150px]">{phone}</span>
            </span>
          </div>
        );
      }
    },
    {
      key: 'date',
      label: 'Applied On',
      render: (row) => (
        <span className="text-xs text-slate-600 dark:text-slate-400 flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
          {new Date(row.createdAt).toLocaleDateString()}
        </span>
      )
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status || 'Pending'} />
    },
    {
      key: 'notes',
      label: 'Admin Remarks',
      render: (row) => row.adminNotes ? (
        <div className="flex items-start gap-1 text-xs max-w-[250px] line-clamp-2" title={row.adminNotes}>
          <MessageSquare className="w-3 h-3 text-primary shrink-0 mt-0.5" />
          <span className="text-muted-foreground font-medium">{row.adminNotes}</span>
        </div>
      ) : (
        <span className="text-muted-foreground/40 italic">No notes added</span>
      )
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => {
        const isPending = row.status === 'Pending';
        return (
          <div className="flex items-center gap-2">
            {isPending ? (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Approve Application"
                  className="h-8 w-8 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-600 transition-all text-muted-foreground"
                  onClick={() => onOpenAction(row, 'Approved')}
                >
                  <Check className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Decline Application"
                  className="h-8 w-8 rounded-lg hover:bg-rose-500/10 hover:text-rose-600 transition-all text-muted-foreground"
                  onClick={() => onOpenAction(row, 'Rejected')}
                >
                  <X className="w-4 h-4" />
                </Button>
              </>
            ) : (
              <Button
                variant="ghost"
                size="sm"
                className="h-8 text-xs text-muted-foreground hover:bg-muted"
                onClick={() => onOpenAction(row, row.status === 'Approved' ? 'Rejected' : 'Approved')}
              >
                Change Status
              </Button>
            )}
          </div>
        );
      }
    }
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
    />
  );
};

export default InternshipEnrollmentTable;
