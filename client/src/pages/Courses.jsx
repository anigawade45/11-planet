import React, { useState, useMemo, useCallback, useEffect } from 'react';
import api from '../lib/api';
import '@/features/courses/styles/Courses.css';
import useCoursesFilter from '@/features/courses/hooks/useCoursesFilter';
import useDebounce from '../hooks/useDebounce';
import CoursesHeader from '@/features/courses/components/CoursesHeader';
import CoursesFilters from '@/features/courses/components/CoursesFilters';
import CoursesGrid from '@/features/courses/components/CoursesGrid';
import CoursesEmptyState from '@/features/courses/components/CoursesEmptyState';
import CoursesLoading from '@/features/courses/components/CoursesLoading';


const Courses = () => {
  // Main data states
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const res = await api.get('/courses?status=Published');
        if (res.data.success) {
          const dbCourses = res.data.data.map(c => ({
            ...c,
            posterUrl: c.thumbnail || c.posterUrl,
            domain: c.category || c.domain,
            studentsEnrolled: c.enrolled ?? c.studentsEnrolled,
            rating: c.rating ?? 4.8,
          }));
          setCourses(dbCourses);
        } else {
          setCourses([]);
        }
      } catch (err) {
        console.error("Failed to fetch courses:", err);
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };
    fetchCourses();
  }, []);

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearchQuery = useDebounce(searchQuery, 300);

  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // newest, rating, duration

  // Extract unique domains dynamically from the loaded courses
  const domains = useMemo(
    () => ['All', ...new Set(courses.map(c => c.domain).filter(Boolean))],
    [courses]
  );

  // Custom Hook for filtering and sorting
  const filteredAndSortedCourses = useCoursesFilter(
    courses,
    debouncedSearchQuery,
    selectedDomain,
    selectedLevel,
    selectedPrice,
    sortBy
  );

  // Handle Reset 
  const handleReset = useCallback(() => {
    setSearchQuery('');
    setSelectedDomain('All');
    setSelectedLevel('All');
    setSelectedPrice('All');
    setSortBy('newest');
  }, []);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">

        {loading ? (
          <CoursesLoading />
        ) : (
          <>
            <CoursesHeader />

            <CoursesFilters
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedDomain={selectedDomain}
              setSelectedDomain={setSelectedDomain}
              selectedLevel={selectedLevel}
              setSelectedLevel={setSelectedLevel}
              selectedPrice={selectedPrice}
              setSelectedPrice={setSelectedPrice}
              sortBy={sortBy}
              setSortBy={setSortBy}
              domains={domains}
            />

            {filteredAndSortedCourses.length > 0 ? (
              <CoursesGrid courses={filteredAndSortedCourses} />
            ) : (
              <CoursesEmptyState handleReset={handleReset} />
            )}
          </>
        )}

      </div>
    </div>
  );
};

export default Courses;
