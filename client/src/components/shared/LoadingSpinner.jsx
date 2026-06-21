import React from 'react';

export function LoadingSpinner({ fullPage = false, label = "Syncing environment..." }) {
  const spinnerElement = (
    <div className="flex flex-col items-center justify-center gap-4 text-muted-foreground p-6">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
        <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
      </div>
      {label && (
        <span className="text-xs font-black uppercase tracking-[0.2em] animate-pulse">
          {label}
        </span>
      )}
    </div>
  );

  if (fullPage) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center relative overflow-hidden z-50">
        <div className="absolute top-[-10%] left-[-10%] w-[300px] h-[300px] rounded-full bg-primary/10 blur-[100px] pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[400px] h-[400px] rounded-full bg-neon-cyan/5 blur-[100px] pointer-events-none" />
        {spinnerElement}
      </div>
    );
  }

  return spinnerElement;
}
export default LoadingSpinner;
