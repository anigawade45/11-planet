import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookText, Edit, Trash2 } from 'lucide-react';
import { getCategoryColor } from '../utils/projectsUtils';

const ProjectGrid = ({
  data,
  loading,
  showFilters,
  onEdit,
  onDelete,
  clearFilters
}) => {
  if (loading) {
    return (
      <div 
        className={cn(
          "grid gap-4 sm:gap-6 animate-pulse",
          showFilters ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
        )} 
        id="projects-loading-skeleton"
      >
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-background border border-border/45 rounded-2xl sm:rounded-3xl p-3 flex flex-col justify-between space-y-4">
            <div className="w-full h-28 sm:h-48 rounded-xl bg-muted dark:bg-white/10" />
            <div className="space-y-3 p-2">
              <div className="h-4 w-1/3 bg-muted dark:bg-white/10 rounded" />
              <div className="h-6 w-3/4 bg-muted dark:bg-white/10 rounded" />
              <div className="h-4 w-1/2 bg-muted dark:bg-white/10 rounded-sm mt-3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] bg-card/20 rounded-3xl border border-dashed border-border/50 text-center p-8">
        <BookText className="w-16 h-16 text-muted-foreground/30 mb-4" />
        <h3 className="text-xl font-black uppercase tracking-widest text-foreground">No Projects Found</h3>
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
    );
  }

  return (
    <div 
      className={cn(
        "grid gap-4 sm:gap-6 transition-all duration-500",
        showFilters ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-2" : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
      )}
    >
      <AnimatePresence>
        {data.map((project) => (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            key={project._id} 
            className="group unified-card overflow-hidden flex flex-col hover:shadow-xl hover:shadow-primary/5"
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
                  <p className="text-[8px] sm:text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-0.5 sm:mb-1 drop-shadow-md wrap-break-word">{project.domain || "Project"}</p>
                  <h3 className="text-sm sm:text-lg font-black text-white leading-tight drop-shadow-lg wrap-break-word line-clamp-3">{project.name}</h3>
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
                  onClick={() => onEdit(project)}
                >
                  <Edit className="w-3 h-3 sm:w-3.5 sm:h-3.5 mr-1.5" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-lg sm:rounded-xl h-8 w-8 sm:h-10 sm:w-10 border-border hover:border-rose-500/50 text-muted-foreground hover:bg-rose-500/5 hover:text-rose-500 transition-all shrink-0"
                  onClick={() => onDelete(project._id)}
                >
                  <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                </Button>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default ProjectGrid;
