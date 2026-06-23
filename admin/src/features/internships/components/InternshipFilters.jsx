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

const InternshipFilters = ({ filters, setFilters }) => {
  return (
    <div className="unified-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4" id="internships-filters-card">
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
        <span className="text-sm font-semibold text-muted-foreground hidden sm:block whitespace-nowrap">Filters:</span>

        {/* Status Filter */}
        <Select
          value={filters.status}
          onValueChange={(val) => setFilters({ ...filters, status: val })}
        >
          <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="Active">Active</SelectItem>
            <SelectItem value="Closed">Closed</SelectItem>
          </SelectContent>
        </Select>

        {/* Type Filter */}
        <Select
          value={filters.type}
          onValueChange={(val) => setFilters({ ...filters, type: val })}
        >
          <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50">
            <SelectValue placeholder="Type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Types</SelectItem>
            <SelectItem value="Online">Online</SelectItem>
            <SelectItem value="Offline">Offline</SelectItem>
            <SelectItem value="Hybrid">Hybrid</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Search Input */}
      <div className="relative w-full md:w-72 shrink-0">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Search internships..."
          value={filters.search}
          onChange={(e) => setFilters({ ...filters, search: e.target.value })}
          className="pl-10 h-10 rounded-xl bg-background border-border text-sm font-medium focus-visible:ring-1 focus-visible:ring-primary/45 focus-visible:border-primary/45 transition-all text-slate-900 dark:text-slate-50"
        />
      </div>
    </div>
  );
};

export default InternshipFilters;
