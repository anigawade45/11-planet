import React from 'react';
import { cn } from '@/lib/utils';

/**
 * Renders categorized API endpoints with HTTP method color-coded indicators
 */
export const EndpointList = ({ endpoints, selectedEndpoint, onSelectEndpoint }) => {
  const getMethodBadgeClass = (method) => {
    switch (method) {
      case 'GET': return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      case 'POST': return 'bg-sky-500/10 text-sky-500 border-sky-500/20';
      case 'PATCH': return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'DELETE': return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      default: return 'bg-slate-500/10 text-slate-500 border-slate-500/20';
    }
  };

  return (
    <div className="space-y-6 max-h-[75vh] overflow-y-auto pr-2" id="sandbox-endpoint-list">
      {endpoints.map((cat, idx) => (
        <div key={idx} className="space-y-2">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1">
            {cat.category}
          </h4>
          <div className="space-y-1">
            {cat.endpoints.map((ep) => {
              const isSelected = selectedEndpoint?.id === ep.id;
              return (
                <button
                  key={ep.id}
                  onClick={() => onSelectEndpoint(ep)}
                  className={cn(
                    "w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3 text-xs",
                    isSelected
                      ? "bg-primary/10 border-primary/30 text-foreground font-semibold shadow-inner"
                      : "bg-muted/10 border-border/30 text-muted-foreground hover:bg-muted/30 hover:text-foreground"
                  )}
                >
                  <span className={cn(
                    "px-2 py-0.5 rounded-md border font-black text-[9px]",
                    getMethodBadgeClass(ep.method)
                  )}>
                    {ep.method}
                  </span>
                  <span className="truncate">{ep.name}</span>
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default EndpointList;
