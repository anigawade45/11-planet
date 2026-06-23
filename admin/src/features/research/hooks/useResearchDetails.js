import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { getResearchDetails, updateResearchStatus } from '../apis/researchApi';
import ResearchTracker from '../lib/researchTracker';

export const useResearchDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const response = await getResearchDetails(id);
        if (response.data && response.data.success) {
          setSubmission(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch submission details from backend", err);
        toast.error("Failed to load details from server");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  const handleStatusChange = async (newStatus) => {
    try {
      const response = await updateResearchStatus(id, newStatus);
      if (response.data && response.data.success) {
        setSubmission(response.data.inquiry);
        ResearchTracker.logStatusUpdate(id, newStatus);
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
    id,
    submission,
    loading,
    navigate,
    handleStatusChange
  };
};

export default useResearchDetails;
