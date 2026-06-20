import React from 'react';
import { Search, SlidersHorizontal } from 'lucide-react';

const CoursesFilters = ({
  searchQuery,
  setSearchQuery,
  selectedDomain,
  setSelectedDomain,
  selectedLevel,
  setSelectedLevel,
  selectedPrice,
  setSelectedPrice,
  sortBy,
  setSortBy,
  domains
}) => {
  return (
    <div className="bg-card border border-border rounded-2xl p-4 md:p-5 shadow-sm mb-10 flex flex-col lg:flex-row gap-4 lg:items-center justify-between">
      
      {/* Search Bar */}
      <div className="relative grow lg:max-w-md">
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
  );
};

export default CoursesFilters;
