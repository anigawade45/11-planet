import React from 'react';
import { Skeleton } from "@/components/ui/skeleton";
    
const CourseSkeleton = () => {
    return (
        <div className="flex flex-row md:flex-col gap-4 md:gap-0 bg-card border border-border rounded-2xl md:rounded-3xl overflow-hidden p-4 md:p-0">
            {/* Image Skeleton */}
            <div className="w-[35%] md:w-full aspect-square md:aspect-video shrink-0">
                <Skeleton className="w-full h-full rounded-xl md:rounded-none" />
            </div>

            {/* Content Skeleton */}
            <div className="flex flex-col grow gap-3 md:p-6 justify-center md:justify-start">
                <div className="flex justify-between items-center mb-1">
                    <Skeleton className="h-5 w-20 rounded-md" />
                    <Skeleton className="h-5 w-12 rounded-md" />
                </div>
                <Skeleton className="h-7 w-full rounded-lg" />
                <Skeleton className="hidden sm:block h-4 w-3/4 rounded-md" />
                
                <div className="mt-auto flex justify-between items-center md:pt-6 md:border-t md:border-border">
                    <div className="flex gap-3">
                        <Skeleton className="h-4 w-16 rounded-md" />
                        <Skeleton className="hidden sm:block h-4 w-16 rounded-md" />
                    </div>
                    <Skeleton className="h-6 w-20 rounded-md" />
                </div>
            </div>
        </div>
    );
};

const CoursesLoading = () => {
    return (
        <div className="space-y-10 animate-in fade-in duration-500">
            {/* Title Skeleton */}
            <div className="space-y-4">
                <Skeleton className="h-12 w-1/3 rounded-xl mx-auto md:mx-0" />
                <Skeleton className="h-6 w-2/3 mx-auto md:mx-0 rounded-lg" />
            </div>

            {/* Filters Skeleton */}
            <div className="flex flex-col lg:flex-row gap-4 items-center justify-between bg-card border border-border p-4 md:p-5 rounded-2xl">
                <Skeleton className="h-11 w-full lg:max-w-md rounded-xl" />
                <div className="flex gap-3 w-full lg:w-auto overflow-x-auto pb-1 lg:pb-0">
                    <Skeleton className="h-11 w-32 shrink-0 rounded-xl" />
                    <Skeleton className="h-11 w-32 shrink-0 rounded-xl" />
                    <Skeleton className="h-11 w-32 shrink-0 rounded-xl" />
                </div>
            </div>

            {/* Grid Skeleton */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
                {[...Array(6)].map((_, i) => (
                    <CourseSkeleton key={i} />
                ))}
            </div>
        </div>
    );
};

export default CoursesLoading;
