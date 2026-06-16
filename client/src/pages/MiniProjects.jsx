import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Menu, X, Frown } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SplitText from '../components/SplitText';
import FilterBar from '../components/miniproject/FilterBar';

// Mock Data for Mini Projects
export const mockProjects = [
  {
    _id: "mp-001",
    title: "React Weather Dashboard",
    description: "Build a beautiful, responsive weather dashboard using React, TailwindCSS, and the OpenWeather API. Learn state management and API integration.",
    domain: "Web Development",
    difficulty: "Beginner",
    duration: "4 Hours",
    techStack: ["React", "Tailwind", "API"],
    posterUrl: "/images/mini-projects/weather.png", // User to copy image here
    videoLink: "https://www.youtube.com/embed/RVFAyFWO4go", // Sample React weather app tutorial
    accentColor: "#3b82f6", // blue
    price: "₹499",
    prerequisites: ["Basic React (Hooks)", "TailwindCSS basics", "Fetch/Axios"],
    learnings: ["Handling asynchronous API calls", "Managing complex state", "Responsive UI design"],
    features: [
      "Real-time weather data fetching",
      "Dynamic UI based on weather conditions",
      "City search with auto-suggestions",
      "Mobile-first responsive design"
    ],
    deliverables: [
      "Complete Source Code (.zip)",
      "Step-by-step Setup Guide",
      "2 Hours Video Walkthrough",
      "Lifetime Access & Updates"
    ]
  },
  {
    _id: "mp-002",
    title: "Task Management API",
    description: "Develop a robust backend API for managing tasks, users, and authentication using Node.js, Express, and MongoDB. Learn RESTful practices.",
    domain: "Backend",
    difficulty: "Intermediate",
    duration: "2 Days",
    techStack: ["Node.js", "Express", "MongoDB"],
    posterUrl: "/images/mini-projects/task-api.png",
    videoLink: "https://www.youtube.com/embed/ENrzD9HAZK4", // Sample Node API tutorial
    accentColor: "#10b981", // green
    price: "₹799",
    prerequisites: ["JavaScript ES6", "Basic Node.js understanding", "Postman / API testing"],
    learnings: ["REST API Architecture", "JWT Authentication", "Mongoose ORM concepts"],
    features: [
      "Secure JWT-based Authentication",
      "CRUD operations for Tasks & Users",
      "Role-based access control (Admin/User)",
      "Error handling & Input validation"
    ],
    deliverables: [
      "Production-ready Backend Code",
      "Postman Collection for API Testing",
      "Database Schema & Seed Scripts",
      "Integration Guide for Frontend"
    ]
  },
  {
    _id: "mp-003",
    title: "Python Web Scraper",
    description: "Create an automated script to scrape data from websites, parse HTML, and export it to CSV format. Learn BeautifulSoup and Pandas.",
    domain: "Data Science",
    difficulty: "Intermediate",
    duration: "1 Day",
    techStack: ["Python", "BS4", "Pandas"],
    posterUrl: "/images/mini-projects/python-scraper.png",
    videoLink: "https://www.youtube.com/embed/XVv6mJpFOb0", // Sample Web Scraper tutorial
    accentColor: "#f59e0b", // yellow
    price: "₹599",
    prerequisites: ["Python fundamentals", "Basic HTML/CSS knowledge"],
    learnings: ["DOM Parsing", "Handling HTTP Requests in Python", "Data manipulation with Pandas"],
    features: [
      "Automated extraction of product data",
      "Bypassing basic anti-bot protections",
      "Data cleaning & formatting with Pandas",
      "Exporting data to CSV & JSON formats"
    ],
    deliverables: [
      "Python Script Source Code",
      "Detailed Code Comments",
      "Sample Dataset (CSV/JSON)",
      "Setup & Execution Instructions"
    ]
  }
];



// Mini Project Card Component
const MiniProjectCard = ({ project, showFullDescription = false }) => {
  const navigate = useNavigate();

  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const numericValue = parseInt(priceStr.replace(/[^\d]/g, ''), 10);
    return isNaN(numericValue) ? 0 : numericValue;
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="group bg-card border border-border rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row cursor-pointer"
      onClick={() => navigate(`/mini-projects/${project._id}`)}
    >
      <div className="md:w-1/3 relative overflow-hidden bg-muted">
        <img 
          src={project.posterUrl} 
          alt={project.title} 
          className="w-full h-48 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"; // fallback
          }}
        />
        <div className="absolute top-4 left-4 bg-background/90 backdrop-blur px-3 py-1 rounded-full border border-white/20 text-xs font-bold shadow-lg" style={{ color: project.accentColor }}>
          {project.price}
        </div>
      </div>
      <div className="p-6 md:p-8 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-3 text-sm font-medium text-muted-foreground">
            <span className="bg-secondary px-3 py-1 rounded-full">{project.domain}</span>
            <span className="flex items-center gap-1">⏱️ {project.duration}</span>
          </div>
          <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-blue-500 transition-colors">
            {project.title}
          </h3>
          <p className={`text-muted-foreground ${showFullDescription ? '' : 'line-clamp-2'} mb-6`}>
            {project.description}
          </p>
        </div>
        
        <div className="flex items-center justify-between mt-auto">
          <div className="flex gap-2 flex-wrap">
            {project.techStack.map(tech => (
              <span key={tech} className="text-xs font-semibold bg-primary/10 text-primary px-2 py-1 rounded-md">
                {tech}
              </span>
            ))}
          </div>
          <button className="text-sm font-bold bg-foreground text-background px-5 py-2 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-colors">
            View Details
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default function MiniProjects() {
  const [filter, setFilter] = useState({ domain: null, minPrice: 0 });
  const [search, setSearch] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.innerWidth < 1024) {
      setIsSidebarOpen(false);
    }
  }, []);

  const parsePrice = (priceStr) => {
    if (!priceStr) return 0;
    const numericValue = parseInt(priceStr.replace(/[^\d]/g, ''), 10);
    return isNaN(numericValue) ? 0 : numericValue;
  };

  const filtered = useMemo(() => {
    return mockProjects.filter(p => {
      const matchDomain = !filter.domain || p.domain === filter.domain;
      const matchPrice = parsePrice(p.price) >= (filter.minPrice || 0);
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
      return matchDomain && matchPrice && matchSearch;
    });
  }, [filter, search]);

  const resetFilters = () => {
    setFilter({ domain: null, minPrice: 0 });
    setSearch('');
  };

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-16 pb-20 px-4 sm:px-12 lg:px-16 overflow-visible font-sans">
      <div className="max-w-[1530px] mx-auto flex flex-col overflow-visible">
        {/* Page Hero */}
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <SplitText
              text="Mini Projects"
              className="text-center font-bold"
              textAlign="center"
            />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kickstart your learning with hands-on mini projects. Search by domain, price range, and find the perfect project to boost your resume.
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
              id="project-search-input"
              type="search"
              autoComplete="off"
              placeholder="Search mini projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 md:py-4 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all text-base md:text-lg"
            />
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-center mb-8 w-full">
          <p className="text-muted-foreground text-sm font-medium bg-secondary/50 px-4 py-2 rounded-full border border-border/50">
            Showing <span className="text-foreground font-bold">{filtered.length}</span> projects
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
                      onReset={() => setFilter({ domain: null, minPrice: 0 })}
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
                      onReset={() => setFilter({ domain: null, minPrice: 0 })}
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Cards Area - Takes remaining space, compacting when sidebar opens */}
          <div className="flex-1 w-full min-h-[70vh] md:min-h-0">
            {filtered.length > 0 ? (
              <div className="flex flex-col gap-6">
                {filtered.map((project) => (
                  <MiniProjectCard
                    key={project._id}
                    project={project}
                    showFullDescription={!isSidebarOpen}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 md:py-32 bg-card border border-border rounded-[2.5rem] text-center shadow-sm px-6 mx-auto w-full max-w-2xl">
                <div className="bg-blue-600/5 p-8 md:p-10 rounded-full mb-8 animate-pulse text-blue-500">
                  <Filter size={48} className="md:w-16 md:h-16 opacity-80" />
                </div>
                <h3 className="text-xl md:text-3xl font-bold text-foreground mb-4 leading-tight">No Matching Projects</h3>
                <p className="text-muted-foreground text-sm md:text-lg mb-10 max-w-md leading-relaxed">
                  We couldn't find any projects matching your current filters. Tap the button below to start over.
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
