import React from 'react';
import { Filter } from 'lucide-react';

const CoursesEmptyState = ({ handleReset }) => {
  return (
    <div className="text-center flex flex-col items-center justify-center py-20 px-4 bg-card border border-border rounded-3xl shadow-sm mt-8">
      <div className="bg-muted p-4 rounded-full mb-4">
        <Filter className="w-10 h-10 text-muted-foreground opacity-60" />
      </div>
      <h3 className="text-2xl font-bold text-foreground mb-2">No courses found</h3>
      <p className="text-muted-foreground max-w-sm mb-6">
        We couldn't find any courses matching your current filters. Try adjusting them or clear your search.
      </p>
      <button
        onClick={handleReset}
        className="px-6 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-bold shadow-sm hover:bg-primary/90 hover:shadow-md transition-all active:scale-95"
      >
        Reset All Filters
      </button>
    </div>
  );
};

export default CoursesEmptyState;
