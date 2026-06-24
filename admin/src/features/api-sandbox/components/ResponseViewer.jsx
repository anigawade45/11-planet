import React from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle2, XCircle, AlertCircle } from 'lucide-react';

/**
 * Renders JSON responses and HTTP status alerts beautifully
 */
export const ResponseViewer = ({ status, statusText, response, headers }) => {
  const getStatusIcon = () => {
    if (status >= 200 && status < 300) return <CheckCircle2 className="w-5 h-5 text-emerald-500" />;
    if (status >= 400) return <XCircle className="w-5 h-5 text-rose-500" />;
    return <AlertCircle className="w-5 h-5 text-amber-500" />;
  };

  const getStatusColor = () => {
    if (status >= 200 && status < 300) return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (status >= 400) return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
  };

  return (
    <div className="space-y-4" id="sandbox-response-viewer">
      <div className="flex items-center justify-between border-b border-border/50 pb-3">
        <h4 className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">
          Server Response
        </h4>
        {status && (
          <div className={cn(
            "flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-black uppercase tracking-wider",
            getStatusColor()
          )}>
            {getStatusIcon()}
            <span>Status: {status} {statusText}</span>
          </div>
        )}
      </div>

      {!status ? (
        <div className="flex flex-col items-center justify-center py-20 text-muted-foreground border border-dashed border-border rounded-2xl bg-muted/5">
          <AlertCircle className="w-8 h-8 mb-2 opacity-30" />
          <p className="text-xs font-medium">Select an endpoint and click "Execute Request" to view results.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {headers && (
            <div className="space-y-1">
              <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Headers</span>
              <pre className="text-[11px] bg-slate-900/60 p-4 rounded-xl border border-slate-800/40 text-slate-400 font-mono overflow-auto max-h-36">
                {JSON.stringify(headers, null, 2)}
              </pre>
            </div>
          )}
          
          <div className="space-y-1">
            <span className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest">Response Body</span>
            <pre className="text-xs bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-rose-300 font-mono overflow-auto max-h-[400px] leading-relaxed select-text shadow-inner">
              {typeof response === 'string' ? response : JSON.stringify(response, null, 2)}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResponseViewer;
