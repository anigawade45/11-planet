import React from 'react';

const DashboardSkeleton = () => {
  return (
    <div className="space-y-8 md:space-y-12 pb-20 animate-pulse">
      {/* Header Section Skeleton */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-48 bg-muted dark:bg-white/5 rounded-lg" />
          <div className="h-4 w-64 bg-muted dark:bg-white/5 rounded-lg animate-pulse" />
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="h-8 w-24 bg-muted dark:bg-white/5 rounded-full" />
          <div className="h-10 w-28 bg-muted dark:bg-white/5 rounded-xl" />
        </div>
      </div>

      {/* Stats Grid Skeleton */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 lg:gap-8">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-36 rounded-3xl bg-muted/20 dark:bg-white/5 border border-border/30 dark:border-white/5 p-6 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 rounded-2xl bg-muted dark:bg-white/10" />
              <div className="w-12 h-6 rounded-full bg-muted dark:bg-white/10" />
            </div>
            <div className="space-y-2">
              <div className="h-3 w-16 bg-muted dark:bg-white/10 rounded" />
              <div className="h-6 w-24 bg-muted dark:bg-white/10 rounded" />
            </div>
          </div>
        ))}
      </div>

      {/* Chart Card Skeleton */}
      <div className="h-[400px] bg-muted/20 dark:bg-white/5 border border-border/30 dark:border-white/5 rounded-3xl p-6 flex flex-col justify-between">
        <div className="flex justify-between items-center">
          <div className="space-y-2">
            <div className="h-5 w-40 bg-muted dark:bg-white/10 rounded" />
            <div className="h-3 w-56 bg-muted dark:bg-white/10 rounded" />
          </div>
          <div className="flex gap-2">
            <div className="h-6 w-16 bg-muted dark:bg-white/10 rounded-md" />
            <div className="h-6 w-16 bg-muted dark:bg-white/10 rounded-md" />
          </div>
        </div>
        <div className="flex-1 w-full bg-muted/10 dark:bg-white/5 rounded-2xl mt-6" />
      </div>

      {/* Latest Releases Widget Skeleton */}
      <div className="bg-muted/20 dark:bg-white/5 border border-border/30 dark:border-white/5 rounded-3xl p-6 space-y-4">
        <div className="space-y-2">
          <div className="h-5 w-36 bg-muted dark:bg-white/10 rounded" />
          <div className="h-3 w-48 bg-muted dark:bg-white/10 rounded" />
        </div>
        <div className="space-y-3">
          {Array.from({ length: 2 }).map((_, i) => (
            <div key={i} className="flex items-center gap-4 p-3 rounded-2xl bg-muted/10 dark:bg-white/5 border border-border/20 dark:border-white/5">
              <div className="w-16 h-16 rounded-xl bg-muted dark:bg-white/10 shrink-0" />
              <div className="flex-1 space-y-2">
                <div className="flex justify-between">
                  <div className="h-4 w-32 bg-muted dark:bg-white/10 rounded" />
                  <div className="h-4 w-12 bg-muted dark:bg-white/10 rounded" />
                </div>
                <div className="h-3 w-20 bg-muted dark:bg-white/10 rounded" />
                <div className="h-3 w-24 bg-muted dark:bg-white/10 rounded" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardSkeleton;
