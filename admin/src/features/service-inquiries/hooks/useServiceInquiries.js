import { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getServiceInquiries } from '../apis/serviceInquiriesApi';
import { filterAndSortServiceInquiries } from '../utils/serviceInquiriesUtils';
import ServiceInquiriesTracker from '../lib/serviceInquiriesTracker';

export const useServiceInquiries = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const navigate = useNavigate();

  const fetchData = async () => {
    setLoading(true);
    ServiceInquiriesTracker.logFetchStart();
    try {
      const response = await getServiceInquiries();
      if (response.data.success) {
        const list = response.data.data || [];
        setData(list);
        ServiceInquiriesTracker.logFetchSuccess(list.length);
      }
    } catch (error) {
      ServiceInquiriesTracker.logFetchFailure(error);
      toast.error("Failed to load service inquiries");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const sortedData = useMemo(() => {
    return filterAndSortServiceInquiries(data, searchQuery, filterPeriod, filterStatus);
  }, [data, searchQuery, filterPeriod, filterStatus]);

  const handleViewDetails = (item) => {
    navigate(`/service-inquiries/${item._id}/details`);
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

export default useServiceInquiries;
