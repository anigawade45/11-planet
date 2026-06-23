import React from 'react';
import { Button } from '@/components/ui/button';

const DiagnosticsCard = ({ onRunDiagnostics }) => {
  return (
    <div className="unified-card p-6" id="diagnostics-card">
      <h4 className="text-sm font-black uppercase tracking-wider text-primary mb-2">Platform Status</h4>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-[10px] font-bold text-foreground">API Services Online</span>
      </div>
      <div className="flex items-center gap-2 mb-4">
        <div className="w-2 h-2 rounded-full bg-emerald-500" />
        <span className="text-[10px] font-bold text-foreground">Database Connected</span>
      </div>
      <Button 
        variant="outline" 
        onClick={onRunDiagnostics}
        className="w-full rounded-xl border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground text-[10px] font-black uppercase tracking-widest h-10" 
        id="run-diagnostics-btn"
      >
        Run Diagnostics
      </Button>
    </div>
  );
};

export default DiagnosticsCard;
