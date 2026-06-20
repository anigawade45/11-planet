import { useState, useEffect, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { Search, Filter } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { cn } from '@/lib/utils';
import api from '@/lib/api';

import StudentProjectCard from '@/components/for-students/student-projects/StudentProjectCard';
import StudentProjectFilterBar from '@/components/for-students/student-projects/StudentProjectFilterBar';
import StudentProjectsHeader from '@/components/for-students/student-projects/StudentProjectsHeader';
import StudentProjectsEmptyState from '@/components/for-students/student-projects/StudentProjectsEmptyState';
import StudentProjectsLoading from '@/components/for-students/student-projects/StudentProjectsLoading';

export default function StudentProjects() {
  const [searchParams] = useSearchParams();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState({ domain: null, tag: null, minPrice: 0 });
  const [showFilters, setShowFilters] = useState(true);

  const category = searchParams.get('category');
  const subcategory = searchParams.get('subcategory');

  useEffect(() => {
    document.title = 'Student Projects — Buy Ready-Made Academic Projects | 11-Planet';
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', 'Browse School, Diploma, UG and PG-level student projects at 11-Planet. Filter by domain, tags, and price to find your perfect academic project.');
  }, []);

  const availableDomains = useMemo(() => {
    const domains = new Set();
    projects.forEach(p => { if (p.domain) domains.add(p.domain); });
    return Array.from(domains).sort();
  }, [projects]);

  const availableTags = useMemo(() => {
    const tags = new Set();
    projects.forEach(p => { if (p.tags) p.tags.forEach(t => tags.add(t)); });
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
      const matchesSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) || p.domain?.toLowerCase().includes(search.toLowerCase()) || p.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()));
      const matchesDomain = !filter.domain || p.domain === filter.domain;
      const matchesTag = !filter.tag || p.tags?.includes(filter.tag);
      const price = p.discountedPrice < p.basePrice ? p.discountedPrice : p.basePrice;
      return matchesSearch && matchesDomain && matchesTag && price >= filter.minPrice;
    });
  }, [projects, search, filter]);

  const resetFilters = () => { setFilter({ domain: null, tag: null, minPrice: 0 }); setSearch(''); };

  return (
    <main className="min-h-screen bg-background pt-28 sm:pt-24 pb-20 px-4 sm:px-12 lg:px-16 overflow-visible font-sans" aria-label="Student projects listing">
      <div className="max-w-[1530px] mx-auto flex flex-col overflow-visible space-y-6">
        <StudentProjectsHeader />

        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="relative w-full max-w-xl">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-4 h-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <input id="student-projects-search" type="search" autoComplete="off" placeholder="Search projects by name, domain, or tag..." value={search} onChange={(e) => setSearch(e.target.value)} aria-label="Search student projects"
              className="w-full pl-10 pr-4 py-3 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-[#39687a]/50 shadow-sm transition-all text-sm" />
          </div>
          <button onClick={() => setShowFilters(!showFilters)} aria-label={showFilters ? 'Hide filters' : 'Show filters'} aria-expanded={showFilters}
            className="px-5 py-3 bg-[#39687a] hover:bg-[#39687a]/90 text-white rounded-full font-medium flex items-center gap-2 shadow-sm transition-all active:scale-95 whitespace-nowrap dark:bg-white dark:text-[#031f30]">
            <Filter size={18} aria-hidden="true" />{showFilters ? 'Hide Filters' : 'Show Filters'}
          </button>
        </div>

        <div className="flex items-center justify-center mb-6 w-full">
          <p role="status" aria-live="polite" className="text-muted-foreground text-xs font-medium bg-secondary/50 px-4 py-1.5 rounded-full border border-border/50">
            Showing <span className="text-foreground font-bold">{filteredProjects.length}</span> projects
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative overflow-hidden">
          {showFilters && (
            <div className="shrink-0 overflow-hidden hidden lg:block sticky top-28">
              <div className="w-[300px] pr-4">
                <StudentProjectFilterBar filter={filter} onFilterChange={setFilter} onReset={resetFilters} availableDomains={availableDomains} availableTags={availableTags} />
              </div>
            </div>
          )}
          <AnimatePresence>
            {showFilters && (
              <div className="w-full lg:hidden overflow-hidden mb-8">
                <div className="bg-card border border-border rounded-3xl p-6 shadow-sm">
                  <StudentProjectFilterBar filter={filter} onFilterChange={setFilter} onReset={resetFilters} availableDomains={availableDomains} availableTags={availableTags} />
                </div>
              </div>
            )}
          </AnimatePresence>
          <div className="flex-1 w-full relative">
            {loading ? <StudentProjectsLoading /> : filteredProjects.length === 0 ? <StudentProjectsEmptyState onReset={resetFilters} /> : (
              <ul className={cn("grid gap-4 sm:gap-6 transition-all duration-500 list-none", showFilters ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3")} aria-label="Student projects">
                <AnimatePresence>
                  {filteredProjects.map((project) => <li key={project._id}><StudentProjectCard project={project} /></li>)}
                </AnimatePresence>
              </ul>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
