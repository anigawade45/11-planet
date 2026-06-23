import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Refactored custom-projects elements
import useCustomProjects from '../hooks/useCustomProjects';
import CustomProjectFilters from '../components/CustomProjectFilters';
import CustomProjectTable from '../components/CustomProjectTable';
import CustomProjectMobileGrid from '../components/CustomProjectMobileGrid';
import { getFilteredCustomProjects } from '../utils/customProjectsUtils';

const CustomProjects = () => {
  const {
    data,
    loading,
    searchQuery,
    setSearchQuery,
    filterPeriod,
    setFilterPeriod,
    filterStatus,
    setFilterStatus,
    clearFilters
  } = useCustomProjects();
  
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "11-Planet | Custom Projects";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', 'Review custom student project outline requests, domain selections, and tech stacks in real-time on 11-Planet.');
  }, []);

  const filteredData = getFilteredCustomProjects(data, {
    searchQuery,
    filterPeriod,
    filterStatus
  });

  // Sort by date descending (latest first)
  const sortedData = [...filteredData].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const handleViewDetails = (item) => {
    navigate(`/custom-projects/${item._id}/details`);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 pb-20 custom-projects-page"
      id="admin-custom-projects-main"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="custom-projects-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">Custom Projects</h1>
          <p className="text-muted-foreground italic mt-1">Review custom project requests and details in real-time.</p>
        </div>
      </header>

      {/* Filters bar */}
      <CustomProjectFilters
        filterPeriod={filterPeriod}
        setFilterPeriod={setFilterPeriod}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {loading ? (
        <>
          {/* Desktop Table Skeletons */}
          <div className="hidden md:block bg-card border border-border/50 rounded-3xl overflow-hidden shadow-2xl relative animate-pulse" id="custom-projects-desktop-skeleton">
            <div className="overflow-x-auto w-full">
              <table className="min-w-[1000px] w-full border-collapse">
                <thead>
                  <tr className="border-b border-border/50 bg-muted/20">
                    <th className="py-5 px-6"><div className="h-3 w-20 bg-muted dark:bg-white/10 rounded" /></th>
                    <th className="py-5 px-6"><div className="h-3 w-16 bg-muted dark:bg-white/10 rounded" /></th>
                    <th className="py-5 px-6"><div className="h-3 w-40 bg-muted dark:bg-white/10 rounded" /></th>
                    <th className="py-5 px-6"><div className="h-3 w-16 bg-muted dark:bg-white/10 rounded" /></th>
                    <th className="py-5 px-6"><div className="h-3 w-16 bg-muted dark:bg-white/10 rounded" /></th>
                    <th className="py-5 px-6 text-right"><div className="h-3 w-16 bg-muted dark:bg-white/10 rounded ml-auto" /></th>
                  </tr>
                </thead>
                <tbody>
                  {Array.from({ length: 5 }).map((_, rIdx) => (
                    <tr key={rIdx} className="border-b border-border/30">
                      <td className="py-4 px-6"><div className="h-4 w-32 bg-muted dark:bg-white/10 rounded" /></td>
                      <td className="py-4 px-6"><div className="h-4 w-24 bg-muted dark:bg-white/10 rounded" /></td>
                      <td className="py-4 px-6"><div className="h-4 w-60 bg-muted dark:bg-white/10 rounded" /></td>
                      <td className="py-4 px-6"><div className="h-4 w-20 bg-muted dark:bg-white/10 rounded" /></td>
                      <td className="py-4 px-6"><div className="h-4 w-16 bg-muted dark:bg-white/10 rounded" /></td>
                      <td className="py-4 px-6 text-right"><div className="h-8 w-16 bg-muted dark:bg-white/10 rounded-xl ml-auto" /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card Skeletons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:hidden gap-3 w-full animate-pulse" id="custom-projects-mobile-skeleton">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="bg-background border border-border/45 rounded-2xl p-4 flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <div className="h-4 w-1/3 bg-muted dark:bg-white/10 rounded" />
                  <div className="h-3.5 w-3/4 bg-muted dark:bg-white/10 rounded" />
                  <div className="h-3 w-1/2 bg-muted dark:bg-white/10 rounded-sm" />
                </div>
                <div className="h-8 w-full bg-muted dark:bg-white/10 rounded-xl" />
              </div>
            ))}
          </div>
        </>
      ) : sortedData.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] bg-card/20 rounded-3xl border border-dashed border-border/50 text-center p-8" id="custom-projects-empty-state">
          <FileText className="w-16 h-16 text-muted-foreground/30 mb-4" />
          <h3 className="text-xl font-black uppercase tracking-widest text-foreground">No Submissions Found</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mt-2">
            Try adjusting your filters or search query to find what you're looking for.
          </p>
          <Button 
            variant="outline" 
            className="mt-6 rounded-xl border-primary/20 hover:bg-primary/5 text-primary uppercase font-black tracking-widest text-[10px]"
            onClick={clearFilters}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <>
          {/* Desktop Table view component */}
          <div className="hidden md:block unified-card overflow-hidden" id="custom-projects-table-container">
            <div className="overflow-x-auto w-full">
              <CustomProjectTable data={sortedData} onViewDetails={handleViewDetails} />
            </div>
          </div>

          {/* Mobile Grid view component */}
          <CustomProjectMobileGrid data={sortedData} onViewDetails={handleViewDetails} />
        </>
      )}
    </motion.main>
  );
};

export default CustomProjects;