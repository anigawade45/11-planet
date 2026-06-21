import { useState, useEffect } from 'react';
import { InternshipService } from '../services/internshipService';

export function useInternships() {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setLoading(true);
        const data = await InternshipService.getInternships();
        setInternships(data.internships || []);
        setError(null);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  return { internships, loading, error, setInternships };
}
