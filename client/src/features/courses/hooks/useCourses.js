import { useState, useEffect } from 'react';
import { CourseService } from '../services/courseService';

export function useCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setLoading(true);
        const data = await CourseService.getCourses();
        const rawCourses = data.data || [];
        const mappedCourses = rawCourses.map(c => ({
          ...c,
          posterUrl: c.thumbnail || c.posterUrl,
          domain: c.category || c.domain,
          studentsEnrolled: c.enrolled ?? c.studentsEnrolled,
          rating: c.rating ?? 4.8,
          price: c.discountedPrice ?? c.price ?? c.basePrice ?? 0,
        }));
        setCourses(mappedCourses);
        setError(null);
      } catch (err) {
        setError(err);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  return { courses, loading, error, setCourses };
}
