import { useState, useEffect } from 'react';
import { CourseService } from '../services/courseService';

export function useCourseDetail(id) {
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchCourse = async () => {
      try {
        setLoading(true);
        const data = await CourseService.getCourseById(id);
        setCourse(data.data);
        setError(null);
      } catch (err) {
        console.error("Failed to fetch course details", err);
        setError(err);
        setCourse(null);
      } finally {
        setLoading(false);
      }
    };
    
    fetchCourse();
  }, [id]);

  return { course, loading, error, setCourse };
}
