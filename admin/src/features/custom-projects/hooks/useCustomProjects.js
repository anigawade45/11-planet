import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as customProjectsApi from '../apis/customProjectsApi';
import { DEFAULT_FILTERS } from '../constants/customProjectsConstants';
import CustomProjectsTracker from '../lib/customProjectsTracker';
import { MOCK_CUSTOM_PROJECTS } from '../data/mockCustomProjects';

/**
 * Custom React hook to manage custom project listings data, loading states,
 * search parameters, and period/status filters.
 */
export const useCustomProjects = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState(DEFAULT_FILTERS.searchQuery);
  const [filterPeriod, setFilterPeriod] = useState(DEFAULT_FILTERS.filterPeriod);
  const [filterStatus, setFilterStatus] = useState(DEFAULT_FILTERS.filterStatus);

  /**
   * Synchronizes submissions records list from API. Reverts to mock datasets if offline.
   */
  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      CustomProjectsTracker.logFetchStart();
      const response = await customProjectsApi.getCustomProjects();
      if (response.data.success) {
        const items = response.data.data;
        setData(items);
        CustomProjectsTracker.logFetchSuccess(items.length);
      }
    } catch (error) {
      console.warn('[Custom Projects Hook] Live fetch failed. Reverting to local mock fallback.', error);
      setData(MOCK_CUSTOM_PROJECTS);
      toast.error("Failed to load live submissions. Loaded mock fallback data.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const clearFilters = () => {
    setSearchQuery('');
    setFilterPeriod('All');
    setFilterStatus('All');
  };

  return {
    data,
    loading,
    searchQuery,
    setSearchQuery,
    filterPeriod,
    setFilterPeriod,
    filterStatus,
    setFilterStatus,
    clearFilters,
    refetch: fetchData
  };
};

export default useCustomProjects;
