const StudentProjectsLoading = () => (
  <div className="flex items-center justify-center min-h-[400px]" role="status" aria-live="polite" aria-label="Loading student projects">
    <div className="relative w-16 h-16">
      <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" aria-hidden="true" />
      <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" aria-hidden="true" />
    </div>
  </div>
);

export default StudentProjectsLoading;
