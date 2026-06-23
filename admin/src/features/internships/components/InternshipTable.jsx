import React from 'react';
import DataTable from '@/components/shared/DataTable';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { Edit, Trash2 } from 'lucide-react';
import { TYPE_CLASSES } from '../constants/internshipsConstants';

const InternshipTable = ({
  data,
  loading,
  onEdit,
  onDelete
}) => {
  const columns = [
    {
      key: 'posterUrl',
      label: 'Poster',
      render: (row) => (
        <img
          src={row.posterUrl || row.poster || "https://via.placeholder.com/150"}
          alt={row.role}
          className="w-10 h-10 rounded-lg object-cover bg-muted border border-border"
        />
      )
    },
    {
      key: 'role',
      label: 'Role & Company',
      sortable: true,
      render: (row) => (
        <div>
          <span className="font-semibold text-slate-900 dark:text-slate-50 wrap-break-word">{row.role}</span>
          <br />
          <span className="text-xs text-muted-foreground">{row.company}</span>
        </div>
      )
    },
    {
      key: 'type',
      label: 'Type',
      render: (row) => {
        const rType = typeof row.type === 'string' 
          ? row.type.charAt(0).toUpperCase() + row.type.slice(1).toLowerCase() 
          : row.type;
        return (
          <Badge variant="outline" className={cn("rounded-full", TYPE_CLASSES[rType] || "bg-muted text-muted-foreground")}>
            {rType}
          </Badge>
        );
      }
    },
    { key: 'domain', label: 'Domain', sortable: true },
    {
      key: 'mentor',
      label: 'Mentor',
      render: (row) => (
        <span className="text-sm font-medium text-slate-900 dark:text-slate-50">{row.mentor?.name || 'N/A'}</span>
      )
    },
    {
      key: 'postedAt',
      label: 'Posted Date',
      sortable: true,
      render: (row) => <span>{row.postedAt ? new Date(row.postedAt).toLocaleDateString() : 'N/A'}</span>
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
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all text-slate-900 dark:text-slate-50"
            onClick={() => onEdit(row)}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 transition-all text-muted-foreground"
            onClick={() => onDelete(row._id)}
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
    />
  );
};

export default InternshipTable;
