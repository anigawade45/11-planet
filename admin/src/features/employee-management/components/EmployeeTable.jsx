import React from 'react';
import DataTable from '@/components/shared/DataTable';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { Edit, Trash2, Eye } from 'lucide-react';
import { getAvatarInfo } from '../utils/employeeUtils';

const EmployeeTable = ({
  data,
  loading,
  onView,
  onEdit,
  onDelete,
  pagination = true,
  currentPage = 1,
  totalPages = 1,
  onPageChange
}) => {
  const columns = [
    {
      key: 'avatar',
      label: 'Avatar',
      render: (row) => {
        const { initials, gradientClass } = getAvatarInfo(row.name);
        return (
          <div className={cn("w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs tracking-wider border shadow-xs bg-linear-to-br select-none", gradientClass)}>
            {initials}
          </div>
        );
      }
    },
    {
      key: 'employeeId',
      label: 'ID',
      sortable: true,
      render: (row) => (
        <span className="font-mono text-xs text-muted-foreground">{row.employeeId}</span>
      )
    },
    {
      key: 'name',
      label: 'Name',
      sortable: true,
      render: (row) => (
        <span className="font-semibold text-slate-900 dark:text-slate-50">{row.name}</span>
      )
    },
    { key: 'mobile', label: 'Mobile', sortable: false },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'domain', label: 'Domain', sortable: true },
    {
      key: 'dateOfJoining',
      label: 'Joining Date',
      sortable: true,
      render: (row) => <span>{row.dateOfJoining ? new Date(row.dateOfJoining).toLocaleDateString() : 'N/A'}</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status || 'Active'} />
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-500 transition-all text-slate-900 dark:text-slate-50"
            onClick={() => onView(row)}
            title="View Details"
          >
            <Eye className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all text-slate-900 dark:text-slate-50"
            onClick={() => onEdit(row)}
            title="Edit Employee"
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 transition-all text-muted-foreground"
            onClick={() => onDelete(row._id || row.id)}
            title="Delete Employee"
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )
    },
  ];

  return (
    <DataTable
      columns={columns}
      data={data}
      loading={loading}
      pagination={pagination}
      currentPage={currentPage}
      totalPages={totalPages}
      onPageChange={onPageChange}
    />
  );
};

export default EmployeeTable;
