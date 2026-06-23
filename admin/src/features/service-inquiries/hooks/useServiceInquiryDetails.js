import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getServiceInquiryDetails, updateServiceInquiryStatus } from '../apis/serviceInquiriesApi';
import ServiceInquiriesTracker from '../lib/serviceInquiriesTracker';

export const useServiceInquiryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const response = await getServiceInquiryDetails(id);
        if (response.data && response.data.success) {
          setSubmission(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch service inquiry details from backend", err);
        toast.error("Failed to load details from server");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    try {
      const response = await updateServiceInquiryStatus(id, newStatus);
      if (response.data && response.data.success) {
        setSubmission(response.data.inquiry);
        ServiceInquiriesTracker.logStatusUpdate(id, newStatus);
        if (newStatus === 'contacted') {
          toast.success("Service inquiry successfully marked as Contacted");
        } else if (newStatus === 'discarded') {
          toast.info("Service inquiry marked as Discarded");
        }
      }
    } catch (err) {
      console.error("Failed to update status in backend database", err);
      toast.error("Failed to update status");
    }
  };

  return {
    id,
    submission,
    loading,
    navigate,
    handleStatusChange
  };
};

export default useServiceInquiryDetails;
