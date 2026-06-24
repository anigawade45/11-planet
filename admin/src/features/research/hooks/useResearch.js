import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getResearchSubmissions } from '../apis/researchApi';
import { filterAndSortResearch } from '../utils/researchUtils';
import ResearchTracker from '../lib/researchTracker';
import { MOCK_RESEARCH_SUBMISSIONS } from '../data/mockResearch';

export const useResearch = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    ResearchTracker.logFetchStart();
    try {
      const response = await getResearchSubmissions();
      if (response.data.success) {
        const rawList = response.data.research || response.data.data || [];
        const mapped = rawList.map(r => ({
          id: r._id,
          studentName: r.fullName || "Student",
          documentType: r.domain || "Research Paper",
          title: r.researchTopic || r.title || "No Title",
          submittedDate: r.createdAt ? new Date(r.createdAt).toLocaleDateString() : new Date().toLocaleDateString(),
          guideName: r.guide || "N/A",
          status: r.contactStatus || r.status || "not contacted",
          ...r
        }));
        setData(mapped);
        ResearchTracker.logFetchSuccess(mapped.length);
      }
    } catch (error) {
      console.warn('[Research Hook] Live fetch failed. Reverting to local mock fallback.', error);
      const mapped = MOCK_RESEARCH_SUBMISSIONS.map(r => ({
        id: r._id,
        studentName: r.fullName,
        documentType: r.domain || "Research Paper",
        title: r.researchTopic,
        submittedDate: new Date(r.createdAt).toLocaleDateString(),
        guideName: "N/A",
        status: r.contactStatus,
        ...r
      }));
      setData(mapped);
      ResearchTracker.logFetchSuccess(mapped.length);
      toast.error("Failed to load live research submissions. Loaded mock fallback.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const sortedData = useMemo(() => {
    return filterAndSortResearch(data, searchQuery, filterPeriod, filterStatus);
  }, [data, searchQuery, filterPeriod, filterStatus]);

  const handleViewDetails = (sub) => {
    navigate(`/research/${sub._id}/researchDetails`);
  };

  const clearFilters = () => {
    setSearchQuery('');
    setFilterPeriod('All');
    setFilterStatus('All');
  };

  return {
    data,
    sortedData,
    loading,
    searchQuery,
    setSearchQuery,
    filterPeriod,
    setFilterPeriod,
    filterStatus,
    setFilterStatus,
    handleViewDetails,
    clearFilters
  };
};

export default useResearch;
