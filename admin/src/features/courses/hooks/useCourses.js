import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as coursesApi from '../apis/coursesApi';
import { DEFAULT_COURSE_FILTERS } from '../constants/coursesConstants';
import CoursesTracker from '../lib/coursesTracker';
import { MOCK_COURSES } from '../data/mockCourses';

/**
 * Custom React hook to manage courses list lifecycle, search/filters, publishing,
 * dialog trigger handles, and deletion operations.
 */
export const useCourses = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(DEFAULT_COURSE_FILTERS);

  // Modals & drawers state configurations
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [previewCourse, setPreviewCourse] = useState(null);

  /**
   * Fetches courses list. Automatically reverts to mock fallback data if offline.
   */
  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      CoursesTracker.logFetchStart();
      const { data } = await coursesApi.getCourses();
      const items = data.data || [];
      setCourses(items);
      CoursesTracker.logFetchSuccess(items.length);
    } catch (error) {
      console.warn('[Courses Hook] API fetch failed. Using fallback mock datasets.', error);
      setCourses(MOCK_COURSES);
      toast.error("Failed to load live courses. Loaded fallback mock data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  /**
   * Toggles the course visibility status (Draft vs Published)
   */
  const togglePublishStatus = async (course) => {
    try {
      const newStatus = course.status === 'Published' ? 'Draft' : 'Published';
      const { data } = await coursesApi.updateCourseStatus(course._id, newStatus);
      setCourses(prev => prev.map(c => c._id === course._id ? data.data : c));
      CoursesTracker.logStatusUpdate(course._id, newStatus);
      toast.success(`Course successfully marked as ${newStatus}`);
    } catch (error) {
      toast.error("Failed to update course status");
    }
  };

  /**
   * Permanently deletes a course item
   */
  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      setLoading(true);
      await coursesApi.deleteCourse(deletingId);
      setCourses(prev => prev.filter(c => c._id !== deletingId));
      CoursesTracker.logDelete(deletingId);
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

  /**
   * Synchronizes list state following successful creation/editing drawer form submit
   */
  const handleFormSuccess = (newData) => {
    if (selectedCourse) {
      setCourses(prev => prev.map(c => c._id === newData._id ? newData : c));
    } else {
      setCourses(prev => [newData, ...prev]);
    }
  };

  return {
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
    handleFormSuccess,
    refetch: fetchCourses
  };
};

export default useCourses;
