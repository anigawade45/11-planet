import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as internshipsApi from '../apis/internshipsApi';
import { DEFAULT_INTERNSHIP_FILTERS } from '../constants/internshipsConstants';
import InternshipsTracker from '../lib/internshipsTracker';
import { MOCK_INTERNSHIPS } from '../data/mockInternships';

/**
 * Custom React hook to manage internship listings data lifecycle, drawer states,
 * filtering and deletion triggers.
 */
export const useInternships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(DEFAULT_INTERNSHIP_FILTERS);

  // Modals & form drawer configurations
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  /**
   * Fetches the internship items from API. Falls back to mock data if offline.
   */
  const fetchInitialData = useCallback(async () => {
    try {
      setLoading(true);
      InternshipsTracker.logFetchStart();
      const response = await internshipsApi.getInternships();
      if (response.data.success) {
        const mapped = response.data.data.map(i => ({
          id: i._id,
          role: i.role || i.title,
          company: i.company || "11-Planet",
          type: i.type || "Online",
          domain: i.domain || i.category || "Research",
          poster: i.posterUrl || i.thumbnail || i.poster,
          mentor: i.mentor || { name: "N/A" },
          postedAt: i.createdAt,
          status: i.status === 'open' || i.status === 'Active' ? 'Active' : 'Closed',
          ...i
        }));
        setInternships(mapped);
        InternshipsTracker.logFetchSuccess(mapped.length);
      }
    } catch (error) {
      console.warn('[Internships Hook] Live fetch failed. Reverting to mock dataset fallback.', error);
      setInternships(MOCK_INTERNSHIPS);
      toast.error("Failed to load live internships. Loaded mock fallback.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  /**
   * Deletes an internship posting
   */
  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      setLoading(true);
      await internshipsApi.deleteInternship(deletingId);
      setInternships(prev => prev.filter(i => i.id !== deletingId));
      InternshipsTracker.logDelete(deletingId);
      toast.success('Internship deleted successfully');
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error('Failed to delete internship');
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
    const mapped = {
      id: newData._id,
      role: newData.role || newData.title,
      company: newData.company || "11-Planet",
      type: newData.type || "Online",
      domain: newData.domain || newData.category || "Research",
      poster: newData.posterUrl || newData.thumbnail || newData.poster,
      mentor: newData.mentor || { name: "N/A" },
      postedAt: newData.createdAt,
      status: newData.status === 'open' || newData.status === 'Active' ? 'Active' : 'Closed',
      ...newData
    };
    if (selectedInternship) {
      setInternships(prev => prev.map(i => i._id === newData._id ? mapped : i));
    } else {
      setInternships(prev => [mapped, ...prev]);
    }
  };

  return {
    internships,
    loading,
    filters,
    setFilters,
    drawerOpen,
    setDrawerOpen,
    selectedInternship,
    setSelectedInternship,
    deleteModalOpen,
    setDeleteModalOpen,
    deletingId,
    setDeletingId,
    handleDelete,
    handleFormSuccess,
    refetch: fetchInitialData
  };
};

export default useInternships;
