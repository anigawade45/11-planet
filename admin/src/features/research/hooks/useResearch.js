import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getResearchSubmissions } from '../apis/researchApi';
import { filterAndSortResearch } from '../utils/researchUtils';
import ResearchTracker from '../lib/researchTracker';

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
        const mapped = response.data.research.map(r => ({
          id: r._id,
          studentName: "Student",
          documentType: r.domain || "Research Paper",
          title: r.title,
          submittedDate: new Date(r.createdAt).toLocaleDateString(),
          guideName: r.guide,
          status: r.status,
          ...r
        }));
        setData(mapped);
        ResearchTracker.logFetchSuccess(mapped.length);
      }
    } catch (error) {
      ResearchTracker.logFetchFailure(error);
      toast.error("Failed to load research submissions");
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
