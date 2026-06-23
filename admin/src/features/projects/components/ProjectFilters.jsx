import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { X, Search, ChevronLeft, ChevronRight } from 'lucide-react';
import { categoriesConfig } from '../constants/projectsConstants';
import { cn } from '@/lib/utils';

const ProjectFilters = ({
  search,
  setSearch,
  selectedCategory,
  setSelectedCategory,
  selectedSubcategory,
  setSelectedSubcategory,
  showFilters,
  setShowFilters
}) => {
  return (
    <>
      {/* Desktop Filter Sidebar (Modern Sliding Drawer Style) */}
      <AnimatePresence initial={false}>
        {showFilters && (
          <motion.div
            initial={{ width: 0, opacity: 0, x: -50 }}
            animate={{ width: 320, opacity: 1, x: 0 }}
            exit={{ width: 0, opacity: 0, x: -50 }}
            transition={{ type: "spring", stiffness: 300, damping: 30 }}
            className="shrink-0 overflow-hidden hidden xl:block sticky top-28"
          >
            <div className="w-[320px] unified-card p-6 h-[calc(100vh-150px)] overflow-y-auto custom-scrollbar" id="projects-sidebar-filters">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-black uppercase text-sm tracking-widest">Target Radar</h3>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  onClick={() => setShowFilters(false)} 
                  className="h-8 w-8 rounded-full hover:bg-rose-500/10 hover:text-rose-500" 
                  id="projects-close-filters-btn"
                >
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
                      className="pl-9 h-12 rounded-2xl bg-background/50 border-border/50 focus:border-primary/50 transition-all text-sm shadow-inner text-slate-900 dark:text-slate-50"
                    />
                  </div>
                </div>

                {/* Classification Selection */}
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
                              className="flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold tracking-tight text-muted-foreground hover:bg-muted/50 hover:text-foreground transition-all group text-left"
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

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="w-full xl:hidden overflow-hidden"
          >
            <div className="unified-card p-6 mb-6" id="projects-mobile-filters-drawer">
              <div className="flex flex-col sm:flex-row gap-6">
                <div className="flex-1 space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input 
                      placeholder="Search projects..." 
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      className="pl-9 h-11 rounded-xl bg-background/50 border-border/50 focus:border-primary/50 text-sm text-slate-900 dark:text-slate-50"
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
                          className="px-4 py-2 rounded-xl text-xs font-bold bg-background border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all text-left"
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
                      <button 
                        onClick={() => { setSelectedCategory('All'); setSelectedSubcategory('All'); }} 
                        className="text-[10px] font-bold text-primary flex items-center"
                      >
                        <ChevronLeft className="w-3 h-3"/> Back
                      </button>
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
    </>
  );
};

export default ProjectFilters;
