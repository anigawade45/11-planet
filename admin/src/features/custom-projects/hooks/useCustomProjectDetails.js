import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as customProjectsApi from '../apis/customProjectsApi';
import CustomProjectsTracker from '../lib/customProjectsTracker';
import { MOCK_CUSTOM_PROJECTS } from '../data/mockCustomProjects';

/**
 * Custom React hook to manage single student Custom Project details loading state,
 * submission details data, and patches contact status.
 */
export const useCustomProjectDetails = (id) => {
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  /**
   * Fetches single submission details. Falls back to matching local mock item if offline.
   */
  const fetchDetails = useCallback(async () => {
    try {
      setLoading(true);
      const response = await customProjectsApi.getCustomProjectDetails(id);
      if (response.data && response.data.success) {
        setSubmission(response.data.data);
      }
    } catch (err) {
      console.warn('[Custom Project Details Hook] Live fetch failed. Reverting to local mock fallback.', err);
      const matchingMock = MOCK_CUSTOM_PROJECTS.find(item => item._id === id);
      setSubmission(matchingMock || null);
      if (!matchingMock) {
        toast.error("Failed to load details from server.");
      }
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchDetails();
  }, [fetchDetails]);

  /**
   * Patches the action status (contacted, discarded, not contacted) in the backend.
   */
  const handleStatusChange = async (newStatus) => {
    try {
      const response = await customProjectsApi.updateCustomProjectStatus(id, newStatus);
      if (response.data && response.data.success) {
        setSubmission(response.data.inquiry);
        CustomProjectsTracker.logStatusUpdate(id, newStatus);
        if (newStatus === 'contacted') {
          toast.success("Inquiry successfully marked as Contacted");
        } else if (newStatus === 'discarded') {
          toast.info("Inquiry marked as Discarded");
        }
      }
    } catch (err) {
      console.error("Failed to update status in backend database", err);
      toast.error("Failed to update status");
    }
  };

  return {
    submission,
    loading,
    handleStatusChange,
    refetch: fetchDetails
  };
};

export default useCustomProjectDetails;
