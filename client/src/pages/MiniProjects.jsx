import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, Menu, X } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import SplitText from '../components/SplitText';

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
    accentColor: "#3b82f6", // blue
    prerequisites: ["Basic React (Hooks)", "TailwindCSS basics", "Fetch/Axios"],
    learnings: ["Handling asynchronous API calls", "Managing complex state", "Responsive UI design"],
    milestones: [
      "Setup Vite + React + Tailwind project",
      "Design the main dashboard layout",
      "Fetch weather data based on user input",
      "Display dynamic weather icons and metrics"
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
    accentColor: "#10b981", // green
    prerequisites: ["JavaScript ES6", "Basic Node.js understanding", "Postman / API testing"],
    learnings: ["REST API Architecture", "JWT Authentication", "Mongoose ORM concepts"],
    milestones: [
      "Initialize Express server and connect MongoDB",
      "Create User and Task schemas",
      "Implement user registration and login (JWT)",
      "Build CRUD routes for tasks with auth middleware"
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
    accentColor: "#f59e0b", // yellow
    prerequisites: ["Python fundamentals", "Basic HTML/CSS knowledge"],
    learnings: ["DOM Parsing", "Handling HTTP Requests in Python", "Data manipulation with Pandas"],
    milestones: [
      "Set up Python virtual environment",
      "Fetch HTML content using 'requests' library",
      "Parse product data using BeautifulSoup",
      "Clean and export data to a CSV file"
    ]
  }
];

// Reusable Filter Bar Component
const FilterBar = ({ filter, onFilterChange, onReset }) => {
  const domains = ["Web Development", "Backend", "Data Science", "Mobile Apps"];
  const difficulties = ["Beginner", "Intermediate", "Advanced"];

  return (
    <div className="bg-card border border-border rounded-[2rem] p-6 shadow-sm sticky top-32">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-bold text-lg text-foreground">Filters</h3>
        <button onClick={onReset} className="text-sm text-blue-500 hover:text-blue-600 font-medium">Reset</button>
      </div>

      <div className="space-y-6">
        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Domain</h4>
          <div className="flex flex-col gap-2">
            {domains.map(d => (
              <label key={d} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="domain"
                  checked={filter.domain === d}
                  onChange={() => onFilterChange({...filter, domain: d})}
                  className="w-4 h-4 text-blue-600 bg-background border-border focus:ring-blue-500/50"
                />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">{d}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-semibold text-foreground mb-3 uppercase tracking-wider">Difficulty</h4>
          <div className="flex flex-col gap-2">
            {difficulties.map(d => (
              <label key={d} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="radio" 
                  name="difficulty"
                  checked={filter.difficulty === d}
                  onChange={() => onFilterChange({...filter, difficulty: d})}
                  className="w-4 h-4 text-blue-600 bg-background border-border focus:ring-blue-500/50"
                />
                <span className="text-muted-foreground group-hover:text-foreground transition-colors">{d}</span>
              </label>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

// Mini Project Card Component
const MiniProjectCard = ({ project }) => {
  const navigate = useNavigate();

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
          {project.difficulty}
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
          <p className="text-muted-foreground line-clamp-2 mb-6">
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
  const [filter, setFilter] = useState({ domain: null, difficulty: null });
  const [search, setSearch] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.innerWidth < 1024) setIsSidebarOpen(false);
  }, []);

  const filtered = useMemo(() => {
    return mockProjects.filter(p => {
      const matchDomain = !filter.domain || p.domain === filter.domain;
      const matchDiff = !filter.difficulty || p.difficulty === filter.difficulty;
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
      return matchDomain && matchDiff && matchSearch;
    });
  }, [filter, search]);

  return (
    <div className="min-h-screen bg-background pt-20 sm:pt-16 pb-20 px-4 sm:px-12 lg:px-16 overflow-visible font-sans">
      <div className="max-w-[1530px] mx-auto flex flex-col">
        {/* Page Hero */}
        <div className="text-center mb-10 mt-10">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6">
            <SplitText text="Mini Projects" className="text-center font-bold" textAlign="center" />
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Kickstart your learning with hands-on mini projects. Filter by domain, difficulty, and find the perfect project to boost your resume.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-4 w-full max-w-3xl mx-auto mb-16 px-2 sm:px-0">
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-4 bg-card border border-border rounded-2xl shadow-sm hover:bg-secondary transition-all text-blue-500"
          >
            <Menu size={24} />
          </button>
          <div className="relative flex-1">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <input
              type="search"
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-4 py-3 md:py-4 bg-card border border-border rounded-full text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-blue-500/50 shadow-sm transition-all"
            />
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 items-start relative">
          {/* Sidebar */}
          <div className={`lg:block shrink-0 z-20 ${isSidebarOpen ? 'block w-full lg:w-[320px]' : 'hidden'}`}>
            <FilterBar 
              filter={filter} 
              onFilterChange={setFilter} 
              onReset={() => setFilter({ domain: null, difficulty: null })} 
            />
          </div>

          {/* Cards List */}
          <div className="flex-1 w-full min-h-[50vh]">
            {filtered.length > 0 ? (
              <div className="flex flex-col gap-6">
                {filtered.map(project => (
                  <MiniProjectCard key={project._id} project={project} />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 bg-card border border-border rounded-[2rem] text-center">
                <h3 className="text-2xl font-bold mb-4">No Projects Found</h3>
                <button onClick={() => { setFilter({ domain: null, difficulty: null }); setSearch(''); }} className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold">
                  Reset Filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
