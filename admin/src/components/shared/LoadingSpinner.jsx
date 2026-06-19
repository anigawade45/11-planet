import React from 'react';

export default function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center min-h-[400px]">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
        <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
      </div>
    </div>
  );
}
