import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Menu, X, Frown, BookText } from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import api from '../lib/api';
import StudentProjectFilterBar from '../components/miniproject/StudentProjectFilterBar';

const categoriesConfig = {
  "School Projects": ["Physics Projects", "Chemistry Projects", "Biology / Life Science", "Environmental Science", "Mathematics Models", "Robotics & Automation", "Electronics & IoT", "Renewable Energy", "Computer Science & Coding", "DIY Working Models"],
  "Diploma Projects": ["Computer Engineering", "IT", "Electrical", "Mechanical", "Civil", "Electronics", "AI & Data Science", "IoT", "Final Year Projects"],
  "UG Degree Projects": ["BE / BTech Projects", "BCA Projects", "BBA Projects"],
  "PG Degree Projects": ["ME / MTech Projects", "MBA Projects", "MCA Projects"]
};

const getCategoryColor = (category) => {
  if (category?.includes('School')) return "bg-rose-500/10 text-rose-600 border-none";
  if (category?.includes('Diploma')) return "bg-amber-500/10 text-amber-600 border-none";
  if (category?.includes('UG')) return "bg-emerald-500/10 text-emerald-600 border-none";
  if (category?.includes('PG')) return "bg-violet-500/10 text-violet-600 border-none";
  return "bg-blue-500/10 text-blue-600 border-none";
};

// Student Project Card Component
const StudentProjectCard = ({ project }) => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      key={project._id}
      className="group bg-card hover:bg-card/80 transition-colors border border-border/50 rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col hover:shadow-xl hover:shadow-primary/5 cursor-pointer"
      onClick={() => navigate(`/student-projects/${project._id}`, { state: { search: searchParams.toString() } })}
    >
      <div className="relative h-28 sm:h-48 w-full overflow-hidden bg-muted/20">
        <img
          src={project.posterPath}
          alt={project.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop";
          }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />

        <Badge className={cn("absolute top-2 left-2 sm:top-4 sm:left-4 font-bold tracking-widest text-[8px] sm:text-[10px] uppercase border border-white/10 backdrop-blur-md shadow-xl", getCategoryColor(project.category))}>
          {project.category}
        </Badge>

        <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4 flex justify-between items-end">
          <div className="w-full">
            <p className="text-[8px] sm:text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-0.5 sm:mb-1 drop-shadow-md break-words">{project.domain || "Project"}</p>
            <h3 className="text-sm sm:text-lg font-black text-white leading-tight drop-shadow-lg break-words line-clamp-3">{project.name}</h3>
          </div>
        </div>
      </div>

      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-6">
        <div>
          <div className="flex items-start justify-between gap-2 sm:gap-4 mb-2 sm:mb-4">
            <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap">
              <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-md sm:rounded-lg font-bold text-[8px] sm:text-[10px] uppercase tracking-widest">{project.subcategory}</Badge>
              {project.tags?.slice(0, 2).map((tag, i) => (
                <span key={i} className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center before:content-['•'] before:mr-1 before:text-primary/50">{tag}</span>
              ))}
              {project.tags?.length > 2 && (
                <span className="text-[8px] sm:text-[10px] font-black text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md">+{project.tags.length - 2}</span>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between bg-muted/30 p-2 sm:p-3 rounded-xl sm:rounded-2xl border border-border/50 gap-2">
            <div>
              <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-muted-foreground mb-0.5 sm:mb-1">Base Price</p>
              <div className="flex items-baseline gap-1.5 sm:gap-2 flex-wrap">
                {project.discountedPrice < project.basePrice ? (
                  <>
                    <span className="text-sm sm:text-xl font-black text-foreground">₹{project.discountedPrice}</span>
                    <span className="text-[10px] sm:text-xs font-bold text-rose-500/50 line-through">₹{project.basePrice}</span>
                  </>
                ) : (
                  <span className="text-sm sm:text-xl font-black text-foreground">{project.basePrice === 0 ? 'Free' : `₹${project.basePrice}`}</span>
                )}
              </div>
            </div>
            {project.documentPrice > 0 && (
              <div className="sm:text-right">
                <p className="text-[8px] sm:text-[9px] font-black uppercase tracking-widest text-emerald-500 mb-0.5 sm:mb-1">Add Docs</p>
                <span className="text-[10px] sm:text-sm font-black text-emerald-600 bg-emerald-500/10 px-1.5 py-0.5 sm:px-2 sm:py-1 rounded-md sm:rounded-lg inline-block">+ ₹{project.documentPrice}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            className="flex-1 px-5 py-2.5 bg-[#39687a] hover:bg-[#39687a]/90 text-white text-xs sm:text-sm font-bold uppercase tracking-widest rounded-xl shadow-sm hover:shadow transition-all active:scale-95 dark:bg-white dark:hover:bg-gray-100 dark:text-black cursor-pointer whitespace-nowrap"
          >
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function StudentProjects() {
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ domain: null, tag: null, minPrice: 0 });
  const [showFilters, setShowFilters] = useState(true); // Now visible by default

  // Get category/subcategory from query params
  const category = searchParams.get('category');
  const subcategory = searchParams.get('subcategory');

  // Extract available domains and tags from projects
  const availableDomains = useMemo(() => {
    const domains = new Set();
    projects.forEach(p => {
      if (p.domain) domains.add(p.domain);
    });
    return Array.from(domains).sort();
  }, [projects]);

  const availableTags = useMemo(() => {
    const tags = new Set();
    projects.forEach(p => {
      if (p.tags) p.tags.forEach(t => tags.add(t));
    });
    return Array.from(tags).sort();
  }, [projects]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const params = new URLSearchParams();
        if (category) params.append('category', category);
        if (subcategory) params.append('subcategory', subcategory);

        const { data } = await api.get(`/projects?${params.toString()}`);
        setProjects(data.data || []);
      } catch (error) {
        console.error('Failed to fetch projects:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, [category, subcategory]);

  const filteredProjects = useMemo(() => {
    return projects.filter(p => {
      // Search filter
      const matchesSearch = !search ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.domain?.toLowerCase().includes(search.toLowerCase()) ||
        p.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()));

      // Domain filter
      const matchesDomain = !filter.domain || p.domain === filter.domain;

      // Tag filter
      const matchesTag = !filter.tag || p.tags?.includes(filter.tag);

      // Price filter
      const price = p.discountedPrice < p.basePrice ? p.discountedPrice : p.basePrice;
      const matchesPrice = price >= filter.minPrice;

      return matchesSearch && matchesDomain && matchesTag && matchesPrice;
    });
  }, [projects, search, filter]);

  const resetFilters = () => {
    setFilter({ domain: null, tag: null, minPrice: 0 });
    setSearch('');
  };

  return (
    <div className="min-h-screen bg-background pt-28 sm:pt-24 pb-20 px-4 sm:px-12 lg:px-16 overflow-visible font-sans">
      <div className="max-w-[1530px] mx-auto flex flex-col overflow-visible space-y-6">

        {/* Search + Filter Toggle */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="relative w-full max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-muted-foreground" />
            </div>
            <input
              type="search"
              autoComplete="off"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#39687a]/50 shadow-sm transition-all text-sm"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="px-5 py-3 bg-[#39687a] hover:bg-[#39687a]/90 text-white rounded-full font-medium flex items-center gap-2 shadow-sm transition-all active:scale-95 whitespace-nowrap dark:bg-white dark:text-[#031f30]"
          >
            <Filter size={18} />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </button>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-center mb-6 w-full">
          <div className="text-muted-foreground text-xs font-medium bg-secondary/50 px-4 py-1.5 rounded-full border border-border/50">
            Showing {filteredProjects.length} projects
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative overflow-hidden">

          {/* Filter Sidebar */}
          {showFilters && (
            <div className="shrink-0 overflow-hidden hidden lg:block sticky top-28">
              <div className="w-[300px] pr-4">
                <StudentProjectFilterBar
                  filter={filter}
                  onFilterChange={setFilter}
                  onReset={resetFilters}
                  availableDomains={availableDomains}
                  availableTags={availableTags}
                />
              </div>
            </div>
          )}

          {/* Mobile Filter Drawer */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="w-full lg:hidden overflow-hidden mb-8"
              >
                <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
                  <StudentProjectFilterBar
                    filter={filter}
                    onFilterChange={setFilter}
                    onReset={resetFilters}
                    availableDomains={availableDomains}
                    availableTags={availableTags}
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Project Grid */}
          <div className="flex-1 w-full relative">
            {loading ? (
              <div className="flex items-center justify-center min-h-[400px]">
                <div className="relative w-16 h-16">
                  <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
                  <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
                </div>
              </div>
            ) : filteredProjects.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 md:py-32 bg-card border border-border rounded-[2.5rem] text-center shadow-sm px-6 mx-auto w-full max-w-2xl">
                <div className="bg-[#39687a]/10 p-8 md:p-10 rounded-full mb-8 animate-pulse text-[#39687a]">
                  <BookText size={48} className="md:w-16 md:h-16 opacity-80" />
                </div>
                <h3 className="text-xl md:text-3xl font-bold text-foreground mb-4 leading-tight">
                  No Projects Found
                </h3>
                <p className="text-muted-foreground text-sm md:text-lg mb-10 max-w-md leading-relaxed">
                  We couldn't find any projects matching your current filters.
                </p>
                <button
                  onClick={resetFilters}
                  className="w-full sm:w-auto px-10 py-4 bg-[#39687a] text-white font-bold rounded-2xl shadow-xl shadow-[#39687a]/20 transition-all active:scale-95 text-lg dark:bg-white dark:text-[#031f30]"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div
                className={cn(
                  "grid gap-4 sm:gap-6 transition-all duration-500",
                  showFilters ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                )}
              >
                <AnimatePresence>
                  {filteredProjects.map((project) => (
                    <StudentProjectCard
                      key={project._id}
                      project={project}
                    />
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
