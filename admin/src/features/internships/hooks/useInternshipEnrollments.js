import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as internshipsApi from '../apis/internshipsApi';
import { DEFAULT_APPLICATION_FILTERS } from '../constants/internshipsConstants';
import InternshipsTracker from '../lib/internshipsTracker';
import { MOCK_APPLICATIONS } from '../data/mockInternships';

/**
 * Custom React hook to manage student internship application lists, dialog overlay inputs,
 * and status action submissions.
 */
export const useInternshipEnrollments = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(DEFAULT_APPLICATION_FILTERS);

  // Approval Dialog Modal state configurations
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [actionStatus, setActionStatus] = useState('Approved'); // 'Approved' or 'Rejected'
  const [adminNotes, setAdminNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  /**
   * Fetches the enrollment application list. Falls back to mock data if API is offline.
   */
  const fetchApplications = useCallback(async () => {
    try {
      setLoading(true);
      InternshipsTracker.logEnrollmentFetchStart();
      const { data } = await internshipsApi.getEnrollments();
      const items = data.data || [];
      setApplications(items);
      InternshipsTracker.logEnrollmentFetchSuccess(items.length);
    } catch (error) {
      console.warn('[Applications Hook] Live fetch failed. Reverting to local mock fallback.', error);
      setApplications(MOCK_APPLICATIONS);
      toast.error("Failed to load live internship applications. Loaded mock fallback.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  /**
   * Configures status approval/decline modals with template remark notes body.
   */
  const handleOpenActionDialog = (application, status) => {
    setSelectedApplication(application);
    setActionStatus(status);
    setAdminNotes(
      status === 'Approved'
        ? 'Your application is approved. We will reach out shortly with onboarding details!'
        : 'Thank you for your interest. Unfortunately, we are not moving forward with your application at this time.'
    );
    setDialogOpen(true);
  };

  /**
   * Submits the updated status payload (Approved/Rejected) and notes to the backend.
   */
  const handleUpdateStatus = async () => {
    if (!selectedApplication) return;
    try {
      setSubmitting(true);
      const { data } = await internshipsApi.updateEnrollmentStatus(
        selectedApplication._id,
        actionStatus,
        adminNotes
      );
      setApplications(prev => prev.map(app => app._id === selectedApplication._id ? data.data : app));
      InternshipsTracker.logEnrollmentStatusChange(selectedApplication._id, actionStatus);
      toast.success(`Application successfully marked as ${actionStatus}`);
      setDialogOpen(false);
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to update application status");
    } finally {
      setSubmitting(false);
    }
  };

  return {
    applications,
    loading,
    filters,
    setFilters,
    dialogOpen,
    setDialogOpen,
    selectedApplication,
    actionStatus,
    adminNotes,
    setAdminNotes,
    submitting,
    handleOpenActionDialog,
    handleUpdateStatus,
    refetch: fetchApplications
  };
};

export default useInternshipEnrollments;
