import React, { useState, useEffect } from 'react';
import DataTable from '@/components/shared/DataTable';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Plus, Edit, Trash2, Eye, EyeOff, BookOpen } from 'lucide-react';
import { toast } from 'sonner';
import CourseForm from '@/components/courses/CourseForm';
import CoursePreview from '@/components/courses/CoursePreview';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import adminApi from '@/lib/adminApi';
import StatusBadge from '@/components/shared/StatusBadge';
import './Courses.css';

const Courses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', domain: 'All', level: 'All', status: 'All' });

  // Modals specific states
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewCourse, setPreviewCourse] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const { data } = await adminApi.get('/admin/courses');
        setCourses(data.data || []);
      } catch (error) {
        toast.error("Failed to fetch courses");
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  const getFilteredData = () => {
    let data = [...courses];
    
    if (filters.domain !== 'All') {
      data = data.filter(item => item.domain === filters.domain);
    }
    
    if (filters.level !== 'All') {
      data = data.filter(item => item.level === filters.level);
    }
    
    if (filters.status !== 'All') {
      data = data.filter(item => item.status === filters.status);
    }
    
    if (filters.search) {
      const q = filters.search.toLowerCase();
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
      const { data } = await adminApi.patch(`/admin/courses/${course._id}/status`, { status: newStatus });
      setCourses(courses.map(c => c._id === course._id ? data.data : c));
      toast.success(`Course successfully marked as ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update course status");
    }
  };

  const handleDelete = async () => {
    try {
      await adminApi.delete(`/admin/courses/${deletingId}`);
      setCourses(courses.filter(c => c._id !== deletingId));
      toast.success('Course deleted successfully');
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
      render: (row) => (
        <div className="flex flex-col">
          <span className="font-semibold text-slate-900 dark:text-slate-50">{row.basePrice == 0 ? 'Free' : `₹${row.discountedPrice}`}</span>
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
          <Button
            variant="ghost"
            size="icon"
            title="Preview Course"
            className="h-8 w-8 rounded-lg hover:bg-emerald-500/10 hover:text-emerald-600 transition-all text-slate-900 dark:text-slate-50"
            onClick={() => {
              setPreviewCourse(row);
              setPreviewOpen(true);
            }}
          >
            <BookOpen className="w-4 h-4" />
          </Button>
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

      <div className="bg-card p-4 rounded-2xl border border-border flex items-center gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <span className="text-sm font-semibold text-muted-foreground hidden sm:block whitespace-nowrap">Filters:</span>

          <Select
            value={filters.domain}
            onValueChange={(val) => setFilters({ ...filters, domain: val })}
          >
            <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50">
              <SelectValue placeholder="Domain" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Domains</SelectItem>
              <SelectItem value="IT">IT</SelectItem>
              <SelectItem value="Hardware">Hardware</SelectItem>
              <SelectItem value="Research">Research</SelectItem>
              <SelectItem value="Design">Design</SelectItem>
              <SelectItem value="Business">Business</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.level}
            onValueChange={(val) => setFilters({ ...filters, level: val })}
          >
            <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50">
              <SelectValue placeholder="Level" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Levels</SelectItem>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediate">Intermediate</SelectItem>
              <SelectItem value="Advanced">Advanced</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.status}
            onValueChange={(val) => setFilters({ ...filters, status: val })}
          >
            <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Status</SelectItem>
              <SelectItem value="Published">Published</SelectItem>
              <SelectItem value="Draft">Draft</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <div className="hidden md:block">
          <DataTable
            columns={columns}
            data={getFilteredData()}
            loading={loading}
            onSearch={(val) => setFilters({ ...filters, search: val })}
          />
        </div>

        {/* Mobile Card Grid View */}
        <div className="grid grid-cols-2 md:hidden gap-3 w-full p-4">
          {getFilteredData().map(row => (
            <div key={row._id} className="bg-background border border-border/50 rounded-xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2 mb-3">
                <img 
                  src={row.posterUrl || "https://via.placeholder.com/150"} 
                  alt={row.title} 
                  className="w-full h-24 rounded-lg object-cover bg-muted border border-border" 
                />
                <div>
                  <p className="font-black text-xs text-foreground leading-tight line-clamp-2">{row.title}</p>
                  <p className="text-[9px] font-bold text-muted-foreground truncate uppercase">{row.domain}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <Badge variant="outline" className="text-[8px] font-bold px-1.5 py-0 rounded-md truncate max-w-full">{row.level}</Badge>
                <StatusBadge status={row.status || 'Draft'} variant="mobile" />
              </div>
              <div className="flex items-center justify-between mb-3">
                <div className="flex flex-col">
                  <span className="font-black text-[10px] text-foreground">{row.basePrice == 0 ? 'Free' : `₹${row.discountedPrice}`}</span>
                  {row.basePrice > 0 && row.discountedPrice !== row.basePrice && (
                    <span className="text-[8px] text-muted-foreground line-through">₹{row.basePrice}</span>
                  )}
                </div>
                <span className="font-bold text-[9px] text-muted-foreground">{row.enrolled || 0} enrolled</span>
              </div>
              <div className="flex gap-2 mt-auto pt-2 border-t border-border/50">
                <Button 
                  variant="outline" 
                  className="w-7 h-7 p-0 border-emerald-500/20 text-emerald-600 hover:bg-emerald-500/10 rounded-lg shrink-0" 
                  onClick={() => { setPreviewCourse(row); setPreviewOpen(true); }}
                  title="Preview"
                >
                  <BookOpen className="w-3 h-3" />
                </Button>
                <Button 
                  variant="outline" 
                  className="flex-1 h-7 text-[9px] font-black uppercase border-primary/20 text-primary hover:bg-primary/5 rounded-lg p-0" 
                  onClick={() => { setSelectedCourse(row); setDrawerOpen(true); }}
                >
                  <Edit className="w-3 h-3 mr-1" /> Edit
                </Button>
                <Button 
                  variant="outline" 
                  className="w-7 h-7 p-0 border-rose-500/20 text-rose-500 hover:bg-rose-500/10 rounded-lg shrink-0" 
                  onClick={() => { setDeletingId(row._id); setDeleteModalOpen(true); }}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <CourseForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        course={selectedCourse}
        onSuccess={handleFormSuccess}
      />

      <CoursePreview
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        course={previewCourse}
        onEdit={(courseToEdit) => {
          setPreviewOpen(false);
          setSelectedCourse(courseToEdit);
          setDrawerOpen(true);
        }}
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
