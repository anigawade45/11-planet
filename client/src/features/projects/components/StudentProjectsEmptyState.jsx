import { BookText } from 'lucide-react';

const StudentProjectsEmptyState = ({ onReset }) => (
  <div className="flex flex-col items-center justify-center py-20 md:py-32 bg-card border border-border rounded-[2.5rem] text-center shadow-sm px-6 mx-auto w-full max-w-2xl">
    <div className="bg-[#39687a]/10 p-8 md:p-10 rounded-full mb-8 animate-pulse text-[#39687a]" aria-hidden="true">
      <BookText size={48} className="md:w-16 md:h-16 opacity-80" />
    </div>
    <h2 className="text-xl md:text-3xl font-bold text-foreground mb-4 leading-tight">No Projects Found</h2>
    <p className="text-muted-foreground text-sm md:text-lg mb-10 max-w-md leading-relaxed">
      We couldn't find any projects matching your current filters. Try adjusting or resetting your filters.
    </p>
    <button onClick={onReset} className="w-full sm:w-auto px-10 py-4 bg-[#39687a] text-white font-bold rounded-2xl shadow-xl shadow-[#39687a]/20 transition-all active:scale-95 text-lg dark:bg-white dark:text-[#031f30]">
      Reset Filters
    </button>
  </div>
);

export default StudentProjectsEmptyState;
