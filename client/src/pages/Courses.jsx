import React, { useState, useMemo } from 'react';
import { Search, Filter, SlidersHorizontal, BookOpen } from 'lucide-react';
import { courses as initialCourses } from '../data/courses';
import CourseCard from '../components/course/CourseCard';
import '../css/courses/Courses.css';

const Courses = () => {
  // Main data state
  const [courses] = useState(initialCourses); // Later: fetch from /api/courses and setCourses

  // Filter & Search State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDomain, setSelectedDomain] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [selectedPrice, setSelectedPrice] = useState('All');
  const [sortBy, setSortBy] = useState('newest'); // newest, rating, duration

  // Extract unique domains dynamically from the loaded courses
  const domains = ['All', ...new Set(courses.map(c => c.domain))];

  // Apply Search, Filter, and Sort sequentially
  const filteredAndSortedCourses = useMemo(() => {
    let result = [...courses];

    // 1. Search Query (Title or Tagline)
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      result = result.filter(c => 
        c.title.toLowerCase().includes(q) || 
        c.tagline.toLowerCase().includes(q)
      );
    }

    // 2. Filter by Domain
    if (selectedDomain !== 'All') {
      result = result.filter(c => c.domain === selectedDomain);
    }

    // 3. Filter by Level
    if (selectedLevel !== 'All') {
      result = result.filter(c => c.level === selectedLevel);
    }

    // 4. Filter by Price
    if (selectedPrice !== 'All') {
      if (selectedPrice === 'Free') {
        result = result.filter(c => c.price === 0);
      } else if (selectedPrice === 'Paid') {
        result = result.filter(c => c.price > 0);
      }
    }

    // 5. Sort
    result.sort((a, b) => {
      if (sortBy === 'rating') {
        // Highest rating first
        return b.rating - a.rating; 
      } else if (sortBy === 'duration') {
        // Extract first number from duration ("3 Months" -> 3) mapping longest first
        const getNum = (str) => parseInt(str) || 0;
        return getNum(b.duration) - getNum(a.duration);
      } else {
        // 'newest'
        // For static data, id 'c2' > 'c1'. In DB, we'd use createdAt.
        return b.id.localeCompare(a.id); 
      }
    });

    return result;
  }, [courses, searchQuery, selectedDomain, selectedLevel, selectedPrice, sortBy]);

  // Handle Reset 
  const handleReset = () => {
    setSearchQuery('');
    setSelectedDomain('All');
    setSelectedLevel('All');
    setSelectedPrice('All');
    setSortBy('newest');
  };

  return (
    <div className="min-h-screen bg-background pt-24 pb-20 px-4 md:px-8 transition-colors duration-300">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Hero Section */}
        <div className="text-center mb-10 mt-4">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
             <BookOpen className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 tracking-tight">
            Explore Our Courses
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover a wide range of top-notch courses designed to elevate your skills. From full-stack development to cloud architecture and design.
          </p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-card border border-border rounded-2xl p-4 md:p-5 shadow-sm mb-10 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
          
          {/* Search Bar */}
          <div className="relative flex-grow lg:max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <input 
              type="text" 
              placeholder="Search courses..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-background border border-border text-foreground rounded-xl py-2.5 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all shadow-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Domain Filter */}
            <select 
              className="bg-background border border-border text-foreground rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm min-w-[140px]"
              value={selectedDomain}
              onChange={(e) => setSelectedDomain(e.target.value)}
            >
              {domains.map(d => (
                <option key={d} value={d}>{d === 'All' ? 'All Domains' : d}</option>
              ))}
            </select>

            {/* Level Filter */}
            <select 
              className="bg-background border border-border text-foreground rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm min-w-[130px]"
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
            >
              <option value="All">All Levels</option>
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            {/* Price Filter */}
            <select 
              className="bg-background border border-border text-foreground rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary shadow-sm min-w-[120px]"
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
            >
              <option value="All">Any Price</option>
              <option value="Free">Free</option>
              <option value="Paid">Paid</option>
            </select>

            {/* Sort Bar */}
            <div className="flex items-center gap-2 lg:border-l border-border lg:pl-4 mt-2 lg:mt-0 w-full lg:w-auto">
              <SlidersHorizontal className="w-4 h-4 text-muted-foreground hidden lg:block" />
              <select 
                className="bg-transparent border lg:border-none border-border rounded-xl lg:rounded-none px-3.5 lg:px-0 py-2.5 lg:py-0 w-full lg:w-auto text-foreground text-sm font-semibold focus:outline-none cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option className="bg-background text-foreground" value="newest">Sort by: Newest</option>
                <option className="bg-background text-foreground" value="rating">Top Rated</option>
                <option className="bg-background text-foreground" value="duration">Longest Duration</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count Header */}
        <div className="mb-6 flex justify-between items-center px-1">
          <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
            Results
            <span className="bg-primary/10 text-primary text-sm px-2.5 py-0.5 rounded-full">
              {filteredAndSortedCourses.length}
            </span>
          </h2>
        </div>

        {/* Grid Layout for Courses */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredAndSortedCourses.map(course => (
            <CourseCard key={course.id} {...course} />
          ))}
        </div>
        
        {/* Empty State */}
        {filteredAndSortedCourses.length === 0 && (
          <div className="text-center flex flex-col items-center justify-center py-20 px-4 bg-card border border-border rounded-3xl shadow-sm mt-8">
            <div className="bg-muted p-4 rounded-full mb-4">
              <Filter className="w-10 h-10 text-muted-foreground opacity-60" />
            </div>
            <h3 className="text-2xl font-bold text-foreground mb-2">No courses found</h3>
            <p className="text-muted-foreground max-w-sm mb-6">
              We couldn't find any courses matching your current filters. Try adjusting them or clear your search.
            </p>
            <button 
              onClick={handleReset}
              className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-sm hover:bg-primary/90 hover:shadow-md transition-all active:scale-95"
            >
              Reset All Filters
            </button>
          </div>
        )}
        
      </div>
    </div>
  );
};

export default Courses;
