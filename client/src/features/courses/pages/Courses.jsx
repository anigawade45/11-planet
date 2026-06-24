import React, { useState, useMemo, useCallback, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useCourses } from '@/features/courses/hooks/useCourses';
import '@/features/courses/css/Courses.css';
import useCoursesFilter from '@/features/courses/hooks/useCoursesFilter';
import useDebounce from '@/hooks/useDebounce';
import CoursesHeader from '@/features/courses/components/CoursesHeader';
import CoursesFilters from '@/features/courses/components/CoursesFilters';
import CoursesGrid from '@/features/courses/components/CoursesGrid';
import CoursesEmptyState from '@/features/courses/components/CoursesEmptyState';
import CoursesLoading from '@/features/courses/components/CoursesLoading';
import useSEO from '@/hooks/useSEO';

const Courses = () => {
  useSEO('Explore Courses', 'Level up your development skills with our comprehensive hands-on engineering courses.');
  const { courses, loading } = useCourses();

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
    <motion.main
      id="courses-page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-8 transition-colors duration-300"
      role="main"
    >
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
    </motion.main>
  );
};

export default Courses;
