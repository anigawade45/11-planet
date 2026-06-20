import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import InternshipCard from '../components/internship/InternshipCard';
import FilterBar from '../components/internship/FilterBar';
import SplitText from '../components/SplitText';
import api from '../lib/api';
import { Search, MapPin, Clock, Wallet, Filter, PanelLeftClose, PanelLeftOpen, Frown, Menu, X } from 'lucide-react';
import '../css/internships/Internships.css';

const parseStipend = (stipendStr) => {
  if (!stipendStr || stipendStr === "Unpaid") return 0;
  // Remove non-digit characters and parse as integer
  const numericValue = parseInt(stipendStr.replace(/[^\d]/g, ''), 10);
  // Handle cases like "₹10,000 - ₹15,000" by taking the lower bound
  if (stipendStr.includes('-')) {
    const parts = stipendStr.split('-');
    return parseInt(parts[0].replace(/[^\d]/g, ''), 10);
  }
  return numericValue;
};

import api from '../lib/api';

export default function Internships() {
  const [dbInternships, setDbInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  const [filter, setFilter] = useState({
    domain: null,
    type: null,
    duration: null,
    minStipend: 0
  });
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  // Fetch from DB
  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const res = await api.get('/admin/internships'); // Using admin endpoint for now or we can create a public one
        if (res.data.success) {
          const mapped = res.data.internships.map(i => ({
            id: i._id,
            role: i.title,
            company: i.company || "11-Planet",
            type: i.type,
            domain: i.category || i.domain,
            stipend: i.stipend,
            duration: i.duration,
            skills: i.skills || [],
            poster: i.thumbnail || i.poster,
            description: i.description
          }));
          setDbInternships(mapped);
        }
      } catch (err) {
        console.error("Client fetch failed:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  // Merge dummy and DB
  const allInternships = useMemo(() => {
    return [...dbInternships, ...internships];
  }, [dbInternships]);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        setLoading(true);
        const { data } = await api.get('/internships?status=Active');
        setInternships(data.data || []);
      } catch (error) {
        console.error("Failed to fetch internships", error);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);

  // Filtering logic
  const filtered = useMemo(() => {
    return allInternships.filter(i => {
      const matchDomain = !filter.domain || i.domain === filter.domain;
      const matchType = !filter.type || i.type?.toLowerCase() === filter.type?.toLowerCase();
      const matchDuration = !filter.duration || i.duration === filter.duration;
      const matchStipend = parseStipend(i.stipend) >= (filter.minStipend || 0);
      const matchSearch = i.role?.toLowerCase().includes(debouncedSearch.toLowerCase()) ||
        i.company?.toLowerCase().includes(debouncedSearch.toLowerCase());

      return matchDomain && matchType && matchDuration && matchStipend && matchSearch;
    });
  }, [filter, debouncedSearch, allInternships]);

  const resetFilters = () => {
    setFilter({ domain: null, type: null, duration: null, minStipend: 0 });
    setSearch('');
  };

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-16 pb-20 px-4 sm:px-12 lg:px-16 overflow-visible font-sans">
      <div className="max-w-[1530px] mx-auto flex flex-col overflow-visible">
        {/* Page Hero */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <SplitText
              text="Find Your Internship"
              className="text-center font-bold"
              textAlign="center"
            />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Discover amazing opportunities with 11-Planet. Search by your preferred role, domain, format, and timeline to find your perfect fit.
          </p>
        </div>

        {/* Unified Search & Filter Bar */}
        <div className="flex items-center gap-4 w-full max-w-3xl mx-auto mb-16 px-2 sm:px-0">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-4 bg-card border border-border rounded-2xl shadow-sm hover:bg-secondary transition-all active:scale-95 text-blue-500 group"
            title={isSidebarOpen ? "Close Filters" : "Open Filters"}
          >
            <Menu size={24} className="group-hover:scale-110 transition-transform" />
          </button>
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-muted-foreground" />
            </div>
            <input
              id="role-search-input"
              type="search"
              autoComplete="off"
              placeholder="Search internships by role..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 md:py-4 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all text-base md:text-lg"
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-center mb-8 w-full">
          <p className="text-muted-foreground text-sm font-medium bg-secondary/50 px-4 py-2 rounded-full border border-border/50">
            Showing <span className="text-foreground font-bold">{filtered.length}</span> opportunities
          </p>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative min-h-[600px]">
          
          {/* Mobile Overlay Filter Drawer (lg:hidden) */}
          <AnimatePresence>
             {(isSidebarOpen && window.innerWidth < 1024) && (
               <>
                 <motion.div 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   exit={{ opacity: 0 }}
                   onClick={() => setIsSidebarOpen(false)}
                   className="lg:hidden fixed inset-0 bg-black/40 z-[60]"
                 />
                 <motion.div
                   initial={{ x: "-100%" }}
                   animate={{ x: 0 }}
                   exit={{ x: "-100%" }}
                   transition={{ type: "spring", damping: 30, stiffness: 300 }}
                   className="lg:hidden fixed left-0 top-0 bottom-0 w-[75%] max-w-[300px] bg-background z-[70] p-6 shadow-2xl overflow-y-auto border-r border-border"
                 >
                   <div className="flex items-center justify-between mb-8 sticky top-0 bg-background/95 py-2 z-10">
                      <h2 className="text-2xl font-bold flex items-center gap-2 text-foreground uppercase tracking-tight">
                        <Filter className="text-blue-500" size={24} /> Filters
                      </h2>
                      <button 
                        onClick={() => setIsSidebarOpen(false)}
                        className="p-2 bg-secondary rounded-xl text-muted-foreground hover:text-foreground transition-all active:scale-95"
                      >
                        <X size={20} />
                      </button>
                   </div>
                   <div className="pb-10">
                    <FilterBar
                      filter={filter}
                      onFilterChange={setFilter}
                      onReset={() => setFilter({ domain: null, type: null, duration: null, minStipend: 0 })}
                      internships={internships}
                    />
                   </div>
                 </motion.div>
               </>
             )}
          </AnimatePresence>

          {/* Desktop Sidebar (lg:block, compacts content) */}
          <div className="hidden lg:block shrink-0 sticky top-32 z-20 h-fit">
            <AnimatePresence mode="wait">
              {isSidebarOpen && (
                <motion.div
                  initial={{ width: 0, opacity: 0, x: -20 }}
                  animate={{ width: "360px", opacity: 1, x: 0 }}
                  exit={{ width: 0, opacity: 0, x: -20 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="w-[360px] pr-4">
                    <FilterBar
                      filter={filter}
                      onFilterChange={setFilter}
                      onReset={() => setFilter({ domain: null, type: null, duration: null, minStipend: 0 })}
                      internships={internships}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cards Area - Takes remaining space, compacting when sidebar opens */}
          <div className="flex-1 w-full min-h-[70vh] md:min-h-0">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
              </div>
            ) : filtered.length > 0 ? (
              <div className="flex flex-col gap-6">
                {filtered.map((internship) => (
                  <InternshipCard
                    key={internship._id}
                    id={internship._id}
                    title={internship.role}
                    domain={internship.domain}
                    type={internship.type}
                    duration={internship.duration}
                    stipend={internship.stipend}
                    skills={internship.skills}
                    poster={internship.posterUrl}
                    accentColor={internship.accentColor}
                    description={internship.description}
                    showFullDescription={!isSidebarOpen} 
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 md:py-32 bg-card border border-border rounded-[2.5rem] text-center shadow-sm px-6 mx-auto w-full max-w-2xl">
                <div className="bg-blue-600/5 p-8 md:p-10 rounded-full mb-8 animate-pulse text-blue-500">
                  <Filter size={48} className="md:w-16 md:h-16 opacity-80" />
                </div>
                <h3 className="text-xl md:text-3xl font-bold text-foreground mb-4 leading-tight">No Matching Internships</h3>
                <p className="text-muted-foreground text-sm md:text-lg mb-10 max-w-md leading-relaxed">
                   We couldn't find any opportunities matching your current filters. Tap the button below to start over.
                </p>
                <button
                  onClick={resetFilters}
                  className="w-full sm:w-auto px-10 py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-2xl shadow-xl shadow-blue-500/20 transition-all active:scale-95 text-lg"
                >
                  Reset All Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
