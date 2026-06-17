import React, { useState, useEffect, useMemo } from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit, Trash2, Search, Filter, X, BookText, ChevronLeft, ChevronRight } from 'lucide-react';
import { toast } from 'sonner';
import ProjectForm from '@/components/projects/ProjectForm';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import adminApi from '@/lib/adminApi';
import { motion, AnimatePresence } from 'framer-motion';

const categoriesConfig = {
  "School Projects": ["Physics Projects", "Chemistry Projects", "Biology / Life Science", "Environmental Science", "Mathematics Models", "Robotics & Automation", "Electronics & IoT", "Renewable Energy", "Computer Science & Coding", "DIY Working Models"],
  "Diploma Projects": ["Computer Engineering", "IT", "Electrical", "Mechanical", "Civil", "Electronics", "AI & Data Science", "IoT", "Final Year Projects"],
  "UG Degree Projects": ["BE / BTech Projects", "BCA Projects", "BBA Projects"],
  "PG Degree Projects": ["ME / MTech Projects", "MBA Projects", "MCA Projects"]
};

const getCategoryColor = (category) => {
  if (category?.includes('School')) return 'bg-rose-500/10 text-rose-600 border-none';
  if (category?.includes('Diploma')) return 'bg-amber-500/10 text-amber-600 border-none';
  if (category?.includes('UG')) return 'bg-emerald-500/10 text-emerald-600 border-none';
  if (category?.includes('PG')) return 'bg-violet-500/10 text-violet-600 border-none';
  return 'bg-blue-500/10 text-blue-600 border-none';
};

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Filtering state
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');

  // Modals specific states
  const [formOpen, setFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Global toggle for the filter sidebar (desktop and mobile)
  const [showFilters, setShowFilters] = useState(false); // Default hidden so user sees 3 columns

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        setLoading(true);
        const { data } = await adminApi.get('/projects');
        setProjects(data.data || []);
      } catch (error) {
        toast.error("Failed to fetch projects");
      } finally {
        setLoading(false);
      }
    };
    fetchProjects();
  }, []);

  const filteredProjects = useMemo(() => {
    return projects.filter(item => {
      const matchesSearch = !search || 
        item.name?.toLowerCase().includes(search.toLowerCase()) ||
        item.domain?.toLowerCase().includes(search.toLowerCase()) ||
        item.tags?.some(t => t.toLowerCase().includes(search.toLowerCase()));
      
      const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
      const matchesSubcategory = selectedSubcategory === 'All' || item.subcategory === selectedSubcategory;

      return matchesSearch && matchesCategory && matchesSubcategory;
    });
  }, [projects, search, selectedCategory, selectedSubcategory]);

  const handleDelete = async () => {
    try {
      await adminApi.delete(`/projects/${deletingId}`);
      setProjects(projects.filter(p => p._id !== deletingId));
      toast.success('Project deleted successfully');
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error('Failed to delete project');
    } finally {
      setDeleteModalOpen(false);
      setDeletingId(null);
      setLoading(false);
    }
  };

  const handleFormSuccess = (newData) => {
    if (selectedProject) {
      setProjects(projects.map(p => p._id === newData._id ? newData : p));
    } else {
      setProjects([newData, ...projects]);
    }
    setFormOpen(false);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Student Projects</h1>
          <p className="text-muted-foreground italic mt-1">Manage and deploy student capstones.</p>
        </div>

        <div className="flex gap-3">
          <Button
            variant={showFilters ? "default" : "outline"}
            className={cn(
              "border-border/50 shadow-sm transition-all h-11 px-6 rounded-xl font-black uppercase tracking-widest text-xs",
              showFilters ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
            )}
            onClick={() => setShowFilters(!showFilters)}
          >
            <Filter className="w-4 h-4 mr-2" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-[0_0_20px_rgba(0,224,255,0.3)] h-11 px-6 rounded-xl font-black uppercase tracking-widest text-xs transition-all"
            onClick={() => {
              setSelectedProject(null);
              setFormOpen(true);
            }}
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </div>

      <div className="flex flex-col xl:flex-row gap-8 items-start relative overflow-hidden">
        
        {/* Filter Sidebar (Modern Sliding Drawer Style) */}
        <AnimatePresence initial={false}>
          {showFilters && (
            <motion.div
              initial={{ width: 0, opacity: 0, x: -50 }}
              animate={{ width: 320, opacity: 1, x: 0 }}
              exit={{ width: 0, opacity: 0, x: -50 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="shrink-0 overflow-hidden hidden xl:block sticky top-28"
            >
              <div className="w-[320px] bg-card/40 backdrop-blur-3xl border border-border/50 rounded-3xl p-6 h-[calc(100vh-150px)] overflow-y-auto custom-scrollbar shadow-2xl">
                <div className="flex items-center justify-between mb-8">
                  <h3 className="font-black uppercase text-sm tracking-widest">Target Radar</h3>
                  <Button variant="ghost" size="icon" onClick={() => setShowFilters(false)} className="h-8 w-8 rounded-full hover:bg-rose-500/10 hover:text-rose-500">
                    <X className="w-4 h-4" />
                  </Button>
                </div>

                <div className="space-y-8">
                  {/* Search */}
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Search Database</label>
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input 
                        placeholder="Search name, domain, tags..." 
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="pl-9 h-12 rounded-2xl bg-background/50 border-border/50 focus:border-primary/50 transition-all text-sm shadow-inner"
                      />
                    </div>
                  </div>

                  {/* Modern Drill-Down Category Selection */}
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Classification</label>
                    <div className="relative min-h-[250px] overflow-hidden rounded-2xl border border-border/50 bg-background/30 p-2">
                      <AnimatePresence mode="wait">
                        {selectedCategory === 'All' ? (
                          <motion.div
                            key="categories"
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: -20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col gap-1"
                          >
                            <button
                                onClick={() => { setSelectedCategory('All'); setSelectedSubcategory('All'); }}
                                className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold tracking-tight bg-primary/10 text-primary"
                            >
                                All Categories
                            </button>
                            {Object.keys(categoriesConfig).map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => { setSelectedCategory(cat); setSelectedSubcategory('All'); }}
                                    className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold tracking-tight text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all group"
                                >
                                    {cat}
                                    <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                                </button>
                            ))}
                          </motion.div>
                        ) : (
                          <motion.div
                            key="subcategories"
                            initial={{ x: 20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            exit={{ x: 20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            className="flex flex-col h-full"
                          >
                            <button
                                onClick={() => { setSelectedCategory('All'); setSelectedSubcategory('All'); }}
                                className="flex items-center gap-2 px-3 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all mb-3 w-fit"
                            >
                                <ChevronLeft className="w-3 h-3" /> Back
                            </button>
                            
                            <h4 className="px-3 mb-3 font-black text-foreground">{selectedCategory}</h4>
                            
                            <div className="flex flex-col gap-1 overflow-y-auto pr-1 custom-scrollbar max-h-[300px]">
                              <button
                                  onClick={() => setSelectedSubcategory('All')}
                                  className={cn(
                                      "text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all",
                                      selectedSubcategory === 'All' 
                                          ? "bg-primary/10 text-primary" 
                                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                                  )}
                              >
                                  All Subcategories
                              </button>
                              {categoriesConfig[selectedCategory]?.map(sub => (
                                  <button
                                      key={sub}
                                      onClick={() => setSelectedSubcategory(sub)}
                                      className={cn(
                                          "text-left px-4 py-2.5 rounded-xl text-xs font-bold transition-all",
                                          selectedSubcategory === sub 
                                              ? "bg-primary/10 text-primary" 
                                              : "text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                                      )}
                                  >
                                      {sub}
                                  </button>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Filter Drawer (Shown below header on mobile) */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="w-full xl:hidden overflow-hidden"
            >
              {/* Same Mobile UI but adapted */}
              <div className="bg-card/40 backdrop-blur-3xl border border-border/50 rounded-3xl p-6 shadow-xl mb-6">
                 <div className="flex flex-col sm:flex-row gap-6">
                    <div className="flex-1 space-y-3">
                      <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Search</label>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input 
                          placeholder="Search projects..." 
                          value={search}
                          onChange={(e) => setSearch(e.target.value)}
                          className="pl-9 h-11 rounded-xl bg-background/50 border-border/50 focus:border-primary/50 text-sm"
                        />
                      </div>
                    </div>

                    {selectedCategory === 'All' ? (
                      <div className="flex-1 space-y-3">
                        <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Category</label>
                        <div className="flex flex-wrap gap-2">
                           {Object.keys(categoriesConfig).map(cat => (
                              <button
                                  key={cat}
                                  onClick={() => { setSelectedCategory(cat); setSelectedSubcategory('All'); }}
                                  className="px-4 py-2 rounded-xl text-xs font-bold bg-background border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all"
                              >
                                  {cat}
                              </button>
                          ))}
                        </div>
                      </div>
                    ) : (
                      <div className="flex-1 space-y-3">
                        <div className="flex items-center justify-between">
                          <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">{selectedCategory}</label>
                          <button onClick={() => { setSelectedCategory('All'); setSelectedSubcategory('All'); }} className="text-[10px] font-bold text-primary flex items-center"><ChevronLeft className="w-3 h-3"/> Back</button>
                        </div>
                        <div className="flex flex-wrap gap-2">
                           <button
                                onClick={() => setSelectedSubcategory('All')}
                                className={cn("px-4 py-2 rounded-xl text-xs font-bold transition-all border", selectedSubcategory === 'All' ? "bg-primary/10 border-primary/30 text-primary" : "bg-background border-border/50 text-muted-foreground")}
                            >
                                All
                            </button>
                           {categoriesConfig[selectedCategory]?.map(sub => (
                              <button
                                  key={sub}
                                  onClick={() => setSelectedSubcategory(sub)}
                                  className={cn("px-4 py-2 rounded-xl text-xs font-bold transition-all border", selectedSubcategory === sub ? "bg-primary/10 border-primary/30 text-primary" : "bg-background border-border/50 text-muted-foreground")}
                              >
                                  {sub}
                              </button>
                          ))}
                        </div>
                      </div>
                    )}
                 </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Project Grid (Right Column - dynamically resizes) */}
        <motion.div layout className="flex-1 w-full relative">
            {loading ? (
                <div className="flex items-center justify-center min-h-[400px]">
                    <div className="relative w-16 h-16">
                        <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
                        <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
                    </div>
                </div>
            ) : filteredProjects.length === 0 ? (
                <div className="flex flex-col items-center justify-center min-h-[400px] bg-card/20 rounded-3xl border border-dashed border-border/50 text-center p-8">
                    <BookText className="w-16 h-16 text-muted-foreground/30 mb-4" />
                    <h3 className="text-xl font-black uppercase tracking-widest text-foreground">No Projects Found</h3>
                    <p className="text-sm text-muted-foreground max-w-md mx-auto mt-2">
                        Try adjusting your filters or search query to find what you're looking for.
                    </p>
                    <Button 
                        variant="outline" 
                        className="mt-6 rounded-xl border-primary/20 hover:bg-primary/5 text-primary uppercase font-black tracking-widest text-[10px]"
                        onClick={() => { setSearch(''); setSelectedCategory('All'); setSelectedSubcategory('All'); }}
                    >
                        Clear Filters
                    </Button>
                </div>
            ) : (
                <motion.div 
                  layout 
                  className={cn(
                    "grid gap-4 sm:gap-6 transition-all duration-500",
                    showFilters ? "grid-cols-2 lg:grid-cols-2" : "grid-cols-2 lg:grid-cols-3"
                  )}
                >
                    <AnimatePresence>
                      {filteredProjects.map((project) => (
                          <motion.div 
                              layout
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                              key={project._id} 
                              className="group bg-card hover:bg-card/80 transition-colors border border-border/50 rounded-2xl sm:rounded-3xl overflow-hidden flex flex-col hover:shadow-xl hover:shadow-primary/5"
                          >
                              <div className="relative h-28 sm:h-48 w-full overflow-hidden bg-muted/20">
                                  <img 
                                      src={project.posterPath} 
                                      alt={project.name} 
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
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
                                      <Button
                                          variant="outline"
                                          className="flex-1 rounded-lg sm:rounded-xl h-8 sm:h-10 border-border hover:border-primary/50 hover:bg-primary/5 hover:text-primary text-[9px] sm:text-[10px] font-black uppercase tracking-widest transition-all px-2"
                                          onClick={() => {
                                              setSelectedProject(project);
                                              setFormOpen(true);
                                          }}
                                      >
                                          <Edit className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5" />
                                          Edit
                                      </Button>
                                      <Button
                                          variant="outline"
                                          size="icon"
                                          className="rounded-lg sm:rounded-xl h-8 w-8 sm:h-10 sm:w-10 border-border hover:border-rose-500/50 text-muted-foreground hover:bg-rose-500/5 hover:text-rose-500 transition-all shrink-0"
                                          onClick={() => {
                                              setDeletingId(project._id);
                                              setDeleteModalOpen(true);
                                          }}
                                      >
                                          <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                                      </Button>
                                  </div>
                              </div>
                          </motion.div>
                      ))}
                    </AnimatePresence>
                </motion.div>
            )}
        </motion.div>
      </div>

      {formOpen && (
        <ProjectForm
          open={formOpen}
          onClose={() => setFormOpen(false)}
          project={selectedProject}
          onSuccess={handleFormSuccess}
        />
      )}

      <ConfirmDialog
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        title="Delete Capstone?"
        description="This will permanently delete this project from the database. This action cannot be undone."
        onConfirm={handleDelete}
        confirmText="Delete Project"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  );
};

export default Projects;
