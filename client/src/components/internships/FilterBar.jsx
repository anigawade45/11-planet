import React from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Check, Filter } from 'lucide-react';
import { INTERNSHIP_DOMAINS, INTERNSHIP_DURATIONS, INTERNSHIP_TYPES } from '@/components/internships/data/internship';

export default function FilterBar({ filter, onFilterChange, onReset, internships = [] }) {
  const handleDomain = (val) => onFilterChange({ ...filter, domain: val === 'All' ? null : val });
  const handleType = (val) => onFilterChange({ ...filter, type: val === 'All' ? null : val });
  const handleDuration = (val) => onFilterChange({ ...filter, duration: val === 'All' ? null : val });

  const uniqueDomains = internships.length > 0
    ? [...new Set(internships.map(i => i.domain))].filter(Boolean)
    : INTERNSHIP_DOMAINS;

  const uniqueDurations = internships.length > 0
    ? [...new Set(internships.map(i => i.duration))].filter(Boolean).sort()
    : INTERNSHIP_DURATIONS;

  return (
    <div className="w-full flex flex-col gap-8">
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Filter className="text-blue-500 fill-blue-500/10" size={20} />
            <div className="absolute -top-1 -right-1 bg-blue-500 rounded-full p-0.5 border border-card">
              <Check className="text-white" size={8} />
            </div>
          </div>
          <h3 className="text-lg font-bold text-foreground">Filters</h3>
        </div>
        <button
          onClick={onReset}
          className="text-sm text-blue-500 hover:text-blue-400 font-medium transition-colors"
        >
          Reset All
        </button>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-foreground">Domain</label>
        <Select value={filter.domain || "All"} onValueChange={handleDomain}>
          <SelectTrigger className="w-full bg-secondary border-border focus:ring-blue-500/50">
            <SelectValue placeholder="All Domains" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Domains</SelectItem>
            {uniqueDomains.map(d => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-foreground">Work Type</label>
        <div className="flex flex-col gap-2">
          {['All', ...INTERNSHIP_TYPES].map(t => {
            const isActive = filter.type ? filter.type === t : t === 'All';
            return (
              <button
                key={t}
                onClick={() => handleType(t)}
                className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-lg transition-colors border ${isActive ? 'bg-blue-600/10 border-blue-500/50 text-blue-500' : 'bg-secondary border-transparent text-muted-foreground hover:bg-secondary/80 hover:text-foreground'}`}
              >
                {t === 'All' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            )
          })}
        </div>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-bold text-foreground">Duration</label>
        <Select value={filter.duration || "All"} onValueChange={handleDuration}>
          <SelectTrigger className="w-full bg-secondary border-border focus:ring-blue-500/50">
            <SelectValue placeholder="All Durations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Durations</SelectItem>
            {uniqueDurations.map(d => (
              <SelectItem key={d} value={d}>{d}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-6 pt-4 border-t border-border">
        <div className="flex justify-between items-center">
          <label className="text-sm font-bold text-foreground">Maximum Program Fee (₹)</label>
          <span className="text-xs font-extrabold text-blue-500">
            {filter.maxFee === 0 ? 'Free' : `₹${(filter.maxFee || 10000).toLocaleString()}`}
          </span>
        </div>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="10000"
            step="500"
            value={filter.maxFee !== undefined ? filter.maxFee : 10000}
            onChange={(e) => onFilterChange({ ...filter, maxFee: parseInt(e.target.value) })}
            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
            <span>Free</span>
            <span>2.5K</span>
            <span>5K</span>
            <span>7.5K</span>
            <span>10K+</span>
          </div>
        </div>
      </div>
    </div>
  );
}
