import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as coursesApi from '../apis/coursesApi';
import { DEFAULT_ENROLLMENT_FILTERS } from '../constants/coursesConstants';
import CoursesTracker from '../lib/coursesTracker';
import { MOCK_ENROLLMENTS } from '../data/mockCourses';

/**
 * Custom React hook to manage student course enrollment lifecycle, status confirmation dialogs,
 * admin notification messages, and asynchronous sync triggers.
 */
export const useEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(DEFAULT_ENROLLMENT_FILTERS);

  // Status Action Modal State configurations
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedEnrollment, setSelectedEnrollment] = useState(null);
  const [actionStatus, setActionStatus] = useState('Approved'); // 'Approved' or 'Rejected'
  const [adminMessage, setAdminMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);

  /**
   * Fetches the enrollment requests list. Falls back to mock datasets if API is offline.
   */
  const fetchEnrollments = useCallback(async () => {
    try {
      setLoading(true);
      CoursesTracker.logEnrollmentFetchStart();
      const { data } = await coursesApi.getEnrollments();
      const items = data.data || [];
      setEnrollments(items);
      CoursesTracker.logEnrollmentFetchSuccess(items.length);
    } catch (error) {
      console.warn('[Enrollments Hook] Live fetch failed. Reverting to local mock fallback.', error);
      setEnrollments(MOCK_ENROLLMENTS);
      toast.error("Failed to load live enrollment requests. Loaded mock fallback.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEnrollments();
  }, [fetchEnrollments]);

  /**
   * Configures status approval/decline modals with template notification message body.
   */
  const handleOpenActionDialog = (enrollment, status) => {
    setSelectedEnrollment(enrollment);
    setActionStatus(status);
    setAdminMessage(status === 'Approved' ? 'Your enrollment request is approved. Welcome to the course!' : 'Your enrollment request has been declined.');
    setDialogOpen(true);
  };

  /**
   * Submits the updated status payload (Approved/Rejected) and notes to the backend.
   */
  const handleUpdateStatus = async () => {
    if (!selectedEnrollment) return;
    try {
      setSubmitting(true);
      const { data } = await coursesApi.updateEnrollmentStatus(
        selectedEnrollment._id,
        actionStatus,
        adminMessage
      );
      setEnrollments(prev => prev.map(e => e._id === selectedEnrollment._id ? data.data : e));
      CoursesTracker.logEnrollmentStatusChange(selectedEnrollment._id, actionStatus);
      toast.success(`Enrollment successfully marked as ${actionStatus}`);
      setDialogOpen(false);
    } catch (error) {
      toast.error("Failed to update enrollment status");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    enrollments,
    loading,
    filters,
    setFilters,
    dialogOpen,
    setDialogOpen,
    selectedEnrollment,
    actionStatus,
    adminMessage,
    setAdminMessage,
    submitting,
    handleOpenActionDialog,
    handleUpdateStatus,
    refetch: fetchEnrollments
  };
};

export default useEnrollments;
