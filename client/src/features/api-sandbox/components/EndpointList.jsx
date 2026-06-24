import React from 'react';
import { cn } from '@/lib/utils';

const METHOD_COLORS = {
  GET:    'bg-emerald-500/10 text-emerald-500 border-emerald-500/20',
  POST:   'bg-sky-500/10 text-sky-500 border-sky-500/20',
  PATCH:  'bg-amber-500/10 text-amber-500 border-amber-500/20',
  DELETE: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
};

/**
 * Renders categorized API endpoints with HTTP method colour-coded indicators
 */
export const EndpointList = ({ endpoints, selectedEndpoint, onSelectEndpoint }) => {
  return (
    <div className="space-y-5 max-h-[72vh] overflow-y-auto pr-1 scrollbar-thin" id="sandbox-endpoint-list">
      {endpoints.map((cat, idx) => (
        <div key={idx} className="space-y-1.5">
          <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground pl-1 mb-2">
            {cat.category}
          </h4>
          {cat.endpoints.map((ep) => {
            const isSelected = selectedEndpoint?.id === ep.id;
            return (
              <button
                key={ep.id}
                onClick={() => onSelectEndpoint(ep)}
                className={cn(
                  'w-full text-left p-3 rounded-xl border transition-all flex items-center gap-3 text-xs group',
                  isSelected
                    ? 'bg-primary/10 border-primary/30 text-foreground font-semibold shadow-inner'
                    : 'bg-muted/10 border-border/30 text-muted-foreground hover:bg-muted/30 hover:text-foreground'
                )}
              >
                <span className={cn(
                  'px-2 py-0.5 rounded-md border font-black text-[9px] shrink-0',
                  METHOD_COLORS[ep.method] || 'bg-slate-500/10 text-slate-500 border-slate-500/20'
                )}>
                  {ep.method}
                </span>
                <span className="truncate leading-snug">{ep.name}</span>
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default EndpointList;
