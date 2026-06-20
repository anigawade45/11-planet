import React from 'react';
import { Filter } from 'lucide-react';

export default function StudentProjectFilterBar({ filter, onFilterChange, onReset, availableDomains, availableTags }) {
  return (
    <div className="w-full flex flex-col gap-8">
      <div className="flex items-center justify-between pb-4 border-b border-border">
        <div className="flex items-center gap-2">
          <Filter className="text-blue-500" size={20} />
          <h3 className="text-lg font-bold text-foreground">Filters</h3>
        </div>
        <button
          onClick={onReset}
          className="text-sm text-blue-500 hover:text-blue-400 font-medium transition-colors"
        >
          Reset All
        </button>
      </div>

      {/* Domain Filter */}
      {availableDomains.length > 0 && (
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Domain</label>
          <div className="flex flex-col gap-1">
            {['All', ...availableDomains].map((d) => {
              const isActive = filter.domain ? filter.domain === d : d === 'All';
              return (
                <button
                  key={d}
                  onClick={() => onFilterChange({ ...filter, domain: d === 'All' ? null : d })}
                  className={`w-full text-left px-3 py-2 rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'}`}
                >
                  {d}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Tags Filter */}
      {availableTags.length > 0 && (
        <div className="space-y-3">
          <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Tags</label>
          <div className="flex flex-wrap gap-2">
            {['All', ...availableTags].map((t) => {
              const isActive = filter.tag ? filter.tag === t : t === 'All';
              return (
                <button
                  key={t}
                  onClick={() => onFilterChange({ ...filter, tag: t === 'All' ? null : t })}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors ${isActive ? 'bg-blue-100 text-blue-600' : 'bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground'}`}
                >
                  {t}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Price Filter */}
      <div className="space-y-4 pt-4 border-t border-border">
        <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Desired minimum price (₹)</label>
        <div className="space-y-3">
          <input
            type="range"
            min="0"
            max="20000"
            step="1000"
            value={filter.minPrice || 0}
            onChange={(e) => onFilterChange({ ...filter, minPrice: parseInt(e.target.value) })}
            className="w-full h-1.5 bg-secondary rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
            <span>₹0</span>
            <span>₹5K</span>
            <span>₹10K</span>
            <span>₹15K</span>
            <span>₹20K</span>
          </div>
        </div>
      </div>
    </div>
  );
}
