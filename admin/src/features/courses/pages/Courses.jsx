import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

// Refactored Courses feature elements
import useCourses from '../hooks/useCourses';
import CourseFilters from '../components/CourseFilters';
import CourseTable from '../components/CourseTable';
import CourseMobileGrid from '../components/CourseMobileGrid';
import { getFilteredCourses } from '../utils/coursesUtils';

// Standard Components
import CourseForm from '@/features/courses/components/CourseForm';
import CoursePreview from '@/features/courses/components/CoursePreview';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import CourseEnrollments from './CourseEnrollments';
import '../css/Courses.css';

const Courses = () => {
  const [activeTab, setActiveTab] = useState('courses'); // 'courses' or 'enrollments'
  
  const {
    courses,
    loading,
    filters,
    setFilters,
    drawerOpen,
    setDrawerOpen,
    selectedCourse,
    setSelectedCourse,
    deleteModalOpen,
    setDeleteModalOpen,
    deletingId,
    setDeletingId,
    previewOpen,
    setPreviewOpen,
    previewCourse,
    setPreviewCourse,
    togglePublishStatus,
    handleDelete,
    handleFormSuccess
  } = useCourses();

  useEffect(() => {
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    
    if (activeTab === 'courses') {
      document.title = "11-Planet | Manage Courses";
      metaDesc.setAttribute('content', 'Create masterclasses, track syllabus modules, and manage student course enrollments for 11-Planet admin panel.');
    } else {
      document.title = "11-Planet | Course Enrollments";
      metaDesc.setAttribute('content', 'Review and process student course enrollment requests, contact applicants, and manage registration statuses.');
    }
  }, [activeTab]);

  const filteredData = getFilteredCourses(courses, filters);

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 courses-page"
      id="admin-courses-main"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="courses-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">
            {activeTab === 'courses' ? 'Manage Courses' : 'Course Enrollments'}
          </h1>
          <p className="text-muted-foreground italic mt-1">
            {activeTab === 'courses' 
              ? 'Create masterclasses, track syllables, and manage enrollments.' 
              : 'Review student enrollment requests, contact applicants, and confirm registrations.'}
          </p>
        </div>

        {activeTab === 'courses' && (
          <Button
            className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/20 h-11 px-6 rounded-xl font-medium transition-all"
            onClick={() => {
              setSelectedCourse(null);
              setDrawerOpen(true);
            }}
            id="add-course-btn"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Course
          </Button>
        )}
      </header>

      {/* Tabs */}
      <div className="flex border-b border-border/30 gap-2 mb-6" id="courses-tabs-nav">
        <button
          onClick={() => setActiveTab('courses')}
          id="tab-courses-list"
          className={cn(
            "pb-3 px-6 font-bold text-sm border-b-2 transition-all uppercase tracking-wider cursor-pointer",
            activeTab === 'courses'
              ? "border-violet-600 text-violet-600 dark:text-violet-400"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          Courses List
        </button>
        <button
          onClick={() => setActiveTab('enrollments')}
          id="tab-course-enrollments"
          className={cn(
            "pb-3 px-6 font-bold text-sm border-b-2 transition-all uppercase tracking-wider cursor-pointer",
            activeTab === 'enrollments'
              ? "border-violet-600 text-violet-600 dark:text-violet-400"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          Course Enrollments
        </button>
      </div>

      {activeTab === 'enrollments' ? (
        <CourseEnrollments isEmbedded={true} />
      ) : (
        <>
          <section aria-label="Course Listings View" id="courses-list-section" className="space-y-6">
            {/* Search/Filters */}
            <CourseFilters filters={filters} setFilters={setFilters} />

            <div className="unified-card overflow-hidden" id="courses-table-container">
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <CourseTable
                  data={filteredData}
                  loading={loading}
                  onPreview={(course) => {
                    setPreviewCourse(course);
                    setPreviewOpen(true);
                  }}
                  onTogglePublish={togglePublishStatus}
                  onEdit={(course) => {
                    setSelectedCourse(course);
                    setDrawerOpen(true);
                  }}
                  onDelete={(id) => {
                    setDeletingId(id);
                    setDeleteModalOpen(true);
                  }}
                />
              </div>

              {/* Mobile Cards Feed */}
              <CourseMobileGrid
                data={filteredData}
                loading={loading}
                onEdit={(course) => {
                  setSelectedCourse(course);
                  setDrawerOpen(true);
                }}
                onDelete={(id) => {
                  setDeletingId(id);
                  setDeleteModalOpen(true);
                }}
              />
            </div>

            {/* Course Edit/Create Drawer Form */}
            <CourseForm
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              course={selectedCourse}
              onSuccess={handleFormSuccess}
            />

            {/* Course Syllabus Preview Modal */}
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

            {/* Deletion Dialog Confirmation */}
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
          </section>
        </>
      )}
    </motion.main>
  );
};

export default Courses;
