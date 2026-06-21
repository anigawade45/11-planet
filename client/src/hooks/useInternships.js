import { useState, useEffect } from 'react';
import { InternshipService } from '../services/internshipService';

export function useInternships(params = {}) {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const paramsStr = JSON.stringify(params);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setLoading(true);
        const data = await InternshipService.getInternships(params);
        setInternships(data.data || data.internships || []);
        setError(null);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, [paramsStr]);

  return { internships, loading, error, setInternships };
}
