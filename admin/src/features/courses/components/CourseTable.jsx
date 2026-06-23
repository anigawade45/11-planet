import React from 'react';
import DataTable from '@/components/shared/DataTable';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import StatusBadge from '@/components/shared/StatusBadge';
import { BookOpen, Eye, EyeOff, Edit, Trash2 } from 'lucide-react';
import { LEVEL_COLORS } from '../constants/coursesConstants';

const CourseTable = ({
  data,
  loading,
  onPreview,
  onTogglePublish,
  onEdit,
  onDelete
}) => {
  const columns = [
    {
      key: 'poster',
      label: 'Poster',
      render: (row) => (
        <img
          src={row.posterUrl || "https://via.placeholder.com/150"}
          alt={row.title}
          className="course-poster-thumbnail"
        />
      )
    },
    {
      key: 'title',
      label: 'Title',
      sortable: true,
      render: (row) => (
        <div>
          <span className="font-bold text-slate-900 dark:text-slate-50 line-clamp-1 max-w-[200px]" title={row.title}>
            {row.title}
          </span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{row.domain}</span>
        </div>
      )
    },
    {
      key: 'level',
      label: 'Level',
      render: (row) => (
        <Badge variant="outline" className={cn("rounded-full", LEVEL_COLORS[row.level] || "bg-muted")}>
          {row.level}
        </Badge>
      )
    },
    { key: 'duration', label: 'Duration' },
    {
      key: 'price',
      label: 'Price',
      sortable: true,
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-900 dark:text-slate-50">
            {row.basePrice == 0 ? 'Free' : `₹${row.discountedPrice}`}
          </span>
          {row.basePrice > 0 && row.discountedPrice !== row.basePrice && (
            <span className="text-[10px] text-muted-foreground line-through">₹{row.basePrice}</span>
          )}
        </div>
      )
    },
    { key: 'enrolled', label: 'Enrolled', sortable: true },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status || 'Draft'} />
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          {/* Preview */}
          <Button
            variant="ghost"
            size="icon"
            title="Preview Course"
            className="h-8 w-8 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-600 transition-all text-slate-900 dark:text-slate-50"
            onClick={() => onPreview(row)}
          >
            <BookOpen className="w-4 h-4" />
          </Button>

          {/* Toggle Publish Status */}
          <Button
            variant="ghost"
            size="icon"
            title={row.status === 'Published' ? "Unpublish Course" : "Publish Course"}
            className="h-8 w-8 rounded-lg hover:bg-amber-500/10 hover:text-amber-600 transition-all text-muted-foreground"
            onClick={() => onTogglePublish(row)}
          >
            {row.status === 'Published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>

          {/* Edit */}
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all text-slate-900 dark:text-slate-50"
            onClick={() => onEdit(row)}
          >
            <Edit className="w-4 h-4" />
          </Button>

          {/* Delete */}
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

export default CourseTable;
