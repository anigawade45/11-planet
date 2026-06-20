import React from 'react';
import { Skeleton } from "@/components/ui/skeleton";

const CourseDetailLoading = () => {
  return (
    <div className="min-h-screen bg-background pb-24 animate-in fade-in duration-500">
      {/* Hero Skeleton */}
      <div className="w-full bg-muted/30 dark:bg-background pt-24 pb-12 md:pt-36 md:pb-24 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col-reverse lg:flex-row gap-8 lg:gap-12 items-center lg:items-start">
          <div className="w-full lg:w-3/5 space-y-6">
            <Skeleton className="h-6 w-1/4 rounded-full mx-auto lg:mx-0" />
            <Skeleton className="h-16 md:h-20 w-full rounded-2xl mx-auto lg:mx-0" />
            <Skeleton className="h-24 w-full md:w-4/5 rounded-2xl mx-auto lg:mx-0" />
            <div className="flex justify-center lg:justify-start gap-4">
              <Skeleton className="h-10 w-24 rounded-lg" />
              <Skeleton className="h-10 w-32 rounded-lg" />
              <Skeleton className="h-10 w-28 rounded-lg" />
            </div>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center lg:justify-start">
              <Skeleton className="h-14 w-full sm:w-48 rounded-xl" />
              <Skeleton className="h-6 w-40 rounded-md" />
            </div>
          </div>
          <div className="w-full md:w-2/3 lg:w-2/5 aspect-video md:aspect-4/3 rounded-3xl overflow-hidden shrink-0">
            <Skeleton className="w-full h-full" />
          </div>
        </div>
      </div>

      {/* Tabs Skeleton */}
      <div className="sticky top-[64px] md:top-[72px] z-40 bg-background/95 backdrop-blur-md border-b border-border py-4">
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex gap-8">
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
        </div>
      </div>

      {/* Main Content Skeleton */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 mt-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-16">
          <div className="space-y-6">
            <Skeleton className="h-10 w-1/3 rounded-lg" />
            <div className="space-y-3">
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-2/3 rounded-md" />
            </div>
          </div>
          <div className="bg-muted/50 p-8 rounded-3xl space-y-6 border border-border">
            <Skeleton className="h-8 w-1/4 rounded-md" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="flex gap-3">
                  <Skeleton className="h-6 w-6 rounded-full shrink-0" />
                  <Skeleton className="h-6 w-full rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="hidden lg:block space-y-8">
          <div className="bg-card border border-border p-8 rounded-3xl space-y-6">
            <Skeleton className="h-4 w-1/2 rounded-md" />
            <Skeleton className="h-10 w-1/3 rounded-md" />
            <Skeleton className="h-14 w-full rounded-2xl" />
            <div className="space-y-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="h-5 w-5 rounded-full shrink-0" />
                  <Skeleton className="h-5 w-full rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetailLoading;
