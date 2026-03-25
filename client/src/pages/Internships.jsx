import React, { useState, useMemo, useEffect } from 'react';
import InternshipCard from '../components/internship/InternshipCard';
import FilterBar from '../components/internship/FilterBar';
import SplitText from '../components/SplitText';
import { internships } from '../data/internship';
import { Search, MapPin, Clock, Wallet, Filter } from 'lucide-react';

const parseStipend = (stipendStr) => {
  if (!stipendStr || stipendStr === "Unpaid") return 0;
  // Remove non-digit characters and parse as integer
  const numericValue = parseInt(stipendStr.replace(/[^\d]/g, ''), 10);
  // Handle cases like "₹10,000 - ₹15,000" by taking the lower bound
  if (stipendStr.includes('-')) {
    const parts = stipendStr.split('-');
    return parseInt(parts[0].replace(/[^\d]/g, ''), 10);
  }
  return numericValue;
};

export default function Internships() {
  const [filter, setFilter] = useState({
    domain: null,
    type: null,
    duration: null,
    minStipend: 0
  });
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Filtering logic
  const filtered = useMemo(() => {
    return internships.filter(i => {
      const matchDomain = !filter.domain || i.domain === filter.domain;
      const matchType = !filter.type || i.type === filter.type;
      const matchDuration = !filter.duration || i.duration === filter.duration;
      const matchStipend = parseStipend(i.stipend) >= (filter.minStipend || 0);
      const matchSearch = i.role.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        i.company.toLowerCase().includes(debouncedSearch.toLowerCase());

      return matchDomain && matchType && matchDuration && matchStipend && matchSearch;
    });
  }, [filter, debouncedSearch]);

  const resetFilters = () => {
    setFilter({ domain: null, type: null, duration: null, minStipend: 0 });
    setSearch('');
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 px-4 sm:px-12 lg:px-16 overflow-visible font-sans">
      <div className="max-w-[1500px] mx-auto flex flex-col overflow-visible">
        {/* Page Hero */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <SplitText
              text="Find Your Internship"
              className="text-center font-bold"
            />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover amazing opportunities with 11-Planet. Search by your preferred role, domain, format, and timeline to find your perfect fit.
          </p>
        </div>

        {/* Top Search Bar */}
        <div className="relative w-full max-w-3xl mx-auto mb-16">
          <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground" />
          </div>
          <input
            type="text"
            placeholder="Search internships by role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all text-lg"
          />
        </div>

        {/* Main Content: Left Sidebar + Right List */}
        <div className="flex flex-col lg:flex-row gap-12 items-start relative min-h-[600px]">
          {/* Left Sidebar Filters */}
          <div className="w-full lg:w-[360px] shrink-0 lg:sticky lg:top-32 z-20 h-fit">
            <FilterBar
              filter={filter}
              onFilterChange={setFilter}
              onReset={() => setFilter({ domain: null, type: null, duration: null })}
            />
          </div>

          {/* Right Area: List of Cards */}
          <div className="flex-1 w-full">
            {filtered.length > 0 ? (
              <div className="flex flex-col gap-6">
                {filtered.map((internship) => (
                  <InternshipCard
                    key={internship.id}
                    id={internship.id}
                    title={internship.role}
                    domain={internship.domain}
                    type={internship.type}
                    duration={internship.duration}
                    stipend={internship.stipend}
                    skills={internship.skills}
                    poster={internship.poster}
                    accentColor={internship.accentColor}
                    description={internship.description}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-24 bg-card border border-border rounded-xl text-center shadow-sm">
                <div className="bg-secondary/50 p-6 rounded-full mb-6">
                  <Frown size={64} className="text-muted-foreground opacity-80" />
                </div>
                <h3 className="text-2xl font-semibold text-foreground mb-2">No internships match your filters</h3>
                <p className="text-muted-foreground mb-8 max-w-md">
                  Try adjusting your filter selections or search query to find what you're looking for.
                </p>
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-sm transition-colors text-sm"
                >
                  Clear All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
