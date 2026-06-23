import React from 'react';
import DataTable from '@/components/shared/DataTable';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { Check, X, MessageSquare, User, Mail, Phone, Calendar } from 'lucide-react';

const EnrollmentTable = ({
  data,
  loading,
  onOpenAction
}) => {
  const columns = [
    {
      key: 'course',
      label: 'Course',
      render: (row) => {
        const course = row.courseId;
        return course ? (
          <div className="flex items-center gap-3">
            <img
              src={course.posterUrl || "https://via.placeholder.com/150"}
              alt={course.title}
              className="w-10 h-10 rounded-lg object-cover bg-muted border border-border"
            />
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-50 line-clamp-1 max-w-[200px]" title={course.title}>
                {course.title}
              </span>
              <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{course.domain}</span>
            </div>
          </div>
        ) : (
          <span className="text-muted-foreground italic">Course unavailable</span>
        );
      }
    },
    {
      key: 'student',
      label: 'Student',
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
      label: 'Request Date',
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
      key: 'message',
      label: 'Message',
      render: (row) => row.adminMessage ? (
        <div className="flex items-start gap-1 text-xs max-w-[250px] line-clamp-2" title={row.adminMessage}>
          <MessageSquare className="w-3 h-3 text-primary shrink-0 mt-0.5" />
          <span className="text-muted-foreground font-medium">{row.adminMessage}</span>
        </div>
      ) : (
        <span className="text-muted-foreground/40 italic">No message sent</span>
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
                  title="Approve Enrollment"
                  className="h-8 w-8 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-600 transition-all text-muted-foreground"
                  onClick={() => onOpenAction(row, 'Approved')}
                >
                  <Check className="w-4 h-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  title="Decline Enrollment"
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

export default EnrollmentTable;
