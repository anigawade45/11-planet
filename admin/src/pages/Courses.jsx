import React, { useState, useEffect } from 'react';
import DataTable from '@/components/shared/DataTable';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Plus, Edit, Trash2, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import CourseForm from '@/components/courses/CourseForm';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import adminApi from '@/lib/adminApi';
import '../styles/pages/Courses.css';

const StatusBadge = ({ status }) => {
  return (
    <Badge
      className={cn(
        "rounded-full border-none px-3 tracking-wide",
        status === 'Published'
          ? "bg-emerald-500/10 text-emerald-600"
          : "bg-amber-500/10 text-amber-600"
      )}
    >
      {status}
    </Badge>
  );
};

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  // Modals specific states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
<<<<<<< HEAD
      setLoading(true);
      try {
        const response = await adminApi.get('/admin/courses');
        if (response.data.success) {
          setCourses(response.data.courses);
        }
      } catch (error) {
        console.error("Failed to fetch courses:", error);
        toast.error("Failed to load courses");
=======
      try {
        setLoading(true);
        const { data } = await adminApi.get('/courses');
        setCourses(data.data || []);
      } catch (error) {
        toast.error("Failed to fetch courses");
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const getFilteredData = () => {
    let data = [...courses];
    if (search) {
      const q = search.toLowerCase();
      data = data.filter(item =>
        item.title?.toLowerCase().includes(q) ||
        item.domain?.toLowerCase().includes(q)
      );
    }
    return data;
  };

  const togglePublishStatus = async (course) => {
    try {
      const newStatus = course.status === 'Published' ? 'Draft' : 'Published';
      const { data } = await adminApi.patch(`/courses/${course._id}/status`, { status: newStatus });
      setCourses(courses.map(c => c._id === course._id ? data.data : c));
      toast.success(`Course successfully marked as ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update course status");
    }
  };

  const handleDelete = async () => {
    try {
<<<<<<< HEAD
      setLoading(true);
      const response = await adminApi.delete(`/admin/courses/${deletingId}`);
      if (response.data.success) {
        setCourses(courses.filter(c => c._id !== deletingId));
        toast.success('Course deleted successfully');
      }
=======
      await adminApi.delete(`/courses/${deletingId}`);
      setCourses(courses.filter(c => c._id !== deletingId));
      toast.success('Course deleted successfully');
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error('Failed to delete course');
    } finally {
      setDeleteModalOpen(false);
      setDeletingId(null);
      setLoading(false);
    }
  };

  const handleFormSuccess = (newData) => {
    if (selectedCourse) {
      setCourses(courses.map(c => c._id === newData._id ? newData : c));
    } else {
      setCourses([newData, ...courses]);
    }
  };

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
          <span className="font-bold text-slate-900 dark:text-slate-50 line-clamp-1 max-w-[200px]" title={row.title}>{row.title}</span>
          <span className="text-[10px] text-muted-foreground uppercase tracking-wider">{row.domain}</span>
        </div>
      )
    },
    {
      key: 'level',
      label: 'Level',
      render: (row) => {
        const levelColors = {
          Beginner: "bg-emerald-500/10 text-emerald-600 border-none",
          Intermediate: "bg-blue-500/10 text-blue-600 border-none",
          Advanced: "bg-violet-500/10 text-violet-600 border-none"
        };
        return <Badge variant="outline" className={cn("rounded-full", levelColors[row.level] || "bg-muted")}>{row.level}</Badge>;
      }
    },
    { key: 'duration', label: 'Duration' },
    {
      key: 'price',
      label: 'Price',
      sortable: true,
      render: (row) => <span className="font-semibold text-slate-900 dark:text-slate-50">{row.price == 0 ? 'Free' : `₹${row.price}`}</span>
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
          <Button
            variant="ghost"
            size="icon"
            title={row.status === 'Published' ? "Unpublish Course" : "Publish Course"}
            className="h-8 w-8 rounded-lg hover:bg-amber-500/10 hover:text-amber-600 transition-all text-muted-foreground"
            onClick={() => togglePublishStatus(row)}
          >
            {row.status === 'Published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all text-slate-900 dark:text-slate-50"
            onClick={() => {
              setSelectedCourse(row);
              setDrawerOpen(true);
            }}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 transition-all text-muted-foreground"
            onClick={() => {
              setDeletingId(row._id);
              setDeleteModalOpen(true);
            }}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )
    },
  ];

  return (
    <div className="space-y-6 courses-page">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Manage Courses</h1>
          <p className="text-muted-foreground italic mt-1">Create masterclasses, track syllables, and manage enrollments.</p>
        </div>

        <Button
          className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/20 h-11 px-6 rounded-xl font-medium transition-all"
          onClick={() => {
            setSelectedCourse(null);
            setDrawerOpen(true);
          }}
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Course
        </Button>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <DataTable
          columns={columns}
          data={getFilteredData()}
          loading={loading}
          onSearch={(val) => setSearch(val)} // Data table internal search sync
        />
      </div>

      <CourseForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        course={selectedCourse}
        onSuccess={handleFormSuccess}
      />

      <ConfirmDialog
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        title="Delete Course?"
        description="This will permanently delete this course and all its syllabus configurations. This action cannot be undone."
        onConfirm={handleDelete}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  );
};

export default Courses;
