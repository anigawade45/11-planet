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
import { PERIOD_OPTIONS, STATUS_OPTIONS } from '../constants/customProjectsConstants';

const CustomProjectFilters = ({
  filterPeriod,
  setFilterPeriod,
  filterStatus,
  setFilterStatus,
  searchQuery,
  setSearchQuery
}) => {
  return (
    <div className="unified-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4" id="custom-projects-filters-card">
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
        <span className="text-sm font-semibold text-muted-foreground hidden sm:block whitespace-nowrap">Filters:</span>

        {/* Period Filter Dropdown */}
        <Select value={filterPeriod} onValueChange={setFilterPeriod}>
          <SelectTrigger className="w-full sm:w-[150px] h-10 bg-background border-border text-slate-900 dark:text-slate-50 rounded-xl" id="filter-period-trigger">
            <SelectValue placeholder="Period" />
          </SelectTrigger>
          <SelectContent>
            {PERIOD_OPTIONS.map(opt => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Action Status Filter Dropdown */}
        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-[180px] h-10 bg-background border-border text-slate-900 dark:text-slate-50 rounded-xl" id="filter-status-trigger">
            <SelectValue placeholder="Action Status" />
          </SelectTrigger>
          <SelectContent>
            {STATUS_OPTIONS.map(opt => (
              <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Query Search Field */}
      <div className="relative w-full md:w-72 shrink-0">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search by name, domain..." 
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="pl-10 h-10 rounded-xl bg-background border border-border text-sm font-medium focus-visible:ring-1 focus-visible:ring-primary/45 focus-visible:border-primary/45 transition-all text-slate-900 dark:text-slate-50"
          id="search-projects-input"
        />
      </div>
    </div>
  );
};

export default CustomProjectFilters;
