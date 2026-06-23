import React from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { FILTER_PERIODS, FILTER_STATUSES } from '../constants/serviceInquiriesConstants';

const ServiceInquiryFilters = ({
  filterPeriod,
  setFilterPeriod,
  filterStatus,
  setFilterStatus,
  searchQuery,
  setSearchQuery
}) => {
  return (
    <div className="unified-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-4" id="service-inquiries-filters-card">
      <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
        <span className="text-sm font-semibold text-muted-foreground hidden sm:block whitespace-nowrap">Filters:</span>

        <Select value={filterPeriod} onValueChange={setFilterPeriod}>
          <SelectTrigger className="w-full sm:w-[150px] h-10 bg-background border-border text-slate-900 dark:text-slate-50 rounded-xl" id="filter-period-trigger">
            <SelectValue placeholder="Period" />
          </SelectTrigger>
          <SelectContent>
            {FILTER_PERIODS.map(p => (
              <SelectItem key={p.value} value={p.value}>{p.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select value={filterStatus} onValueChange={setFilterStatus}>
          <SelectTrigger className="w-full sm:w-[180px] h-10 bg-background border-border text-slate-900 dark:text-slate-50 rounded-xl" id="filter-status-trigger">
            <SelectValue placeholder="Action Status" />
          </SelectTrigger>
          <SelectContent>
            {FILTER_STATUSES.map(s => (
              <SelectItem key={s.value} value={s.value}>{s.label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="relative w-full md:w-72 shrink-0">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input 
          placeholder="Search by name, service..." 
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
          className="pl-10 h-10 rounded-xl bg-background border border-border text-sm font-medium focus-visible:ring-1 focus-visible:ring-primary/45 focus-visible:border-primary/45 transition-all text-slate-900 dark:text-slate-50"
          id="search-inquiries-input"
        />
      </div>
    </div>
  );
};

export default ServiceInquiryFilters;
