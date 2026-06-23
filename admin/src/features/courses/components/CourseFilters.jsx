import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';
import { DOMAIN_OPTIONS, LEVEL_OPTIONS } from '../constants/coursesConstants';

const CourseFilters = ({ filters, setFilters }) => {
  return (
    <div className="unified-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4" id="courses-filters-card">
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
        <span className="text-sm font-semibold text-muted-foreground hidden sm:block whitespace-nowrap">Filters:</span>

        {/* Domain Filter */}
        <Select
          value={filters.domain}
          onValueChange={(val) => setFilters({ ...filters, domain: val })}
        >
          <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50" id="filter-domain-trigger">
            <SelectValue placeholder="Domain" />
          </SelectTrigger>
          <SelectContent>
            {DOMAIN_OPTIONS.map(opt => (
              <SelectItem key={opt} value={opt}>{opt === 'All' ? 'All Domains' : opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Level Filter */}
        <Select
          value={filters.level}
          onValueChange={(val) => setFilters({ ...filters, level: val })}
        >
          <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50" id="filter-level-trigger">
            <SelectValue placeholder="Level" />
          </SelectTrigger>
          <SelectContent>
            {LEVEL_OPTIONS.map(opt => (
              <SelectItem key={opt} value={opt}>{opt === 'All' ? 'All Levels' : opt}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status Filter */}
        <Select
          value={filters.status}
          onValueChange={(val) => setFilters({ ...filters, status: val })}
        >
          <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50" id="filter-status-trigger">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="Published">Published</SelectItem>
            <SelectItem value="Draft">Draft</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Search Input */}
      <div className="relative w-full md:w-72 shrink-0">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search courses..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="pl-10 h-10 rounded-xl bg-background border-border text-sm font-medium focus-visible:ring-1 focus-visible:ring-primary/45 focus-visible:border-primary/45 transition-all text-slate-900 dark:text-slate-50"
          id="search-courses-input"
        />
      </div>
    </div>
  );
};

export default CourseFilters;
