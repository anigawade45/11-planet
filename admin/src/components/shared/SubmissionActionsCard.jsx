import React from 'react';
import { Button } from '@/components/ui/button';
import { Ban, CheckCircle } from 'lucide-react';

export default function SubmissionActionsCard({ contactStatus, onStatusChange }) {
  return (
    <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
      <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
        Admin Actions
      </h3>
      <p className="text-xs text-muted-foreground leading-relaxed">
        Use these buttons to update the status of this request in the database.
      </p>
      
      <div className="flex flex-col gap-3 pt-2">
        <Button
          variant="outline"
          className={`w-full h-11 rounded-xl font-bold border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 flex items-center justify-center gap-2 transition-all duration-200 ${
            contactStatus === 'discarded' 
              ? 'bg-rose-100 text-rose-700 border-rose-300 ring-2 ring-rose-200/50' 
              : ''
          }`}
          onClick={() => onStatusChange('discarded')}
        >
          <Ban className="w-4 h-4" /> Discard Idea
        </Button>
        <Button
          variant="outline"
          className={`w-full h-11 rounded-xl font-bold border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 flex items-center justify-center gap-2 transition-all duration-200 ${
            contactStatus === 'contacted' 
              ? 'bg-emerald-100 text-emerald-700 border-emerald-300 ring-2 ring-emerald-200/50' 
              : ''
          }`}
          onClick={() => onStatusChange('contacted')}
        >
          <CheckCircle className="w-4 h-4" /> Mark Contacted
        </Button>
      </div>
    </div>
  );
}
