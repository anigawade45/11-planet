import React from 'react';
import { Check, Filter } from 'lucide-react';

export default function FilterBar({ filter, onFilterChange, onReset }) {
  const domains = ["Web Development", "Backend", "Data Science", "Mobile Apps"];

  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const numericValue = parseInt(priceStr.replace(/[^\d]/g, ''), 10);
    return isNaN(numericValue) ? 0 : numericValue;
  };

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
        <div className="flex flex-col gap-2">
          {['All', ...domains].map(d => {
            const isActive = filter.domain ? filter.domain === d : d === 'All';
            return (
              <button
                key={d}
                onClick={() => onFilterChange({ ...filter, domain: d === 'All' ? null : d })}
                className={`w-full text-left px-4 py-2.5 text-sm font-medium rounded-lg transition-colors border ${isActive ? 'bg-blue-600/10 border-blue-500/50 text-blue-500' : 'bg-secondary border-transparent text-muted-foreground hover:bg-secondary/80 hover:text-foreground'}`}
              >
                {d === 'All' ? 'All Domains' : d}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-6 pt-4 border-t border-border">
        <label className="text-sm font-bold text-foreground">Desired minimum price (₹)</label>
        <div className="space-y-4">
          <input
            type="range"
            min="0"
            max="2000"
            step="100"
            value={filter.minPrice || 0}
            onChange={(e) => onFilterChange({ ...filter, minPrice: parseInt(e.target.value) })}
            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer accent-blue-500"
          />
          <div className="flex justify-between text-[10px] font-bold text-muted-foreground">
            <span>₹0</span>
            <span>₹500</span>
            <span>₹1000</span>
            <span>₹1500</span>
            <span>₹2000</span>
          </div>
          {(filter.minPrice || 0) > 0 && (
            <div className="text-center">
              <span className="text-sm font-bold text-blue-500">₹{filter.minPrice}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
