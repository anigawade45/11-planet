import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import { useNavigate, useSearchParams } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { getCategoryColor } from '../utils/getCategoryColor';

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
      role="article"
      aria-label={`View project: ${project.name}`}
    >
      <div className="relative h-28 sm:h-48 w-full overflow-hidden bg-muted/20">
        <img
          src={project.posterPath}
          alt={project.name}
          width={400}
          height={192}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
          onError={(e) => { e.target.src = "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop"; }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" aria-hidden="true" />
        <Badge className={cn("absolute top-2 left-2 sm:top-4 sm:left-4 font-bold tracking-widest text-[8px] sm:text-[10px] uppercase border border-white/10 backdrop-blur-md shadow-xl", getCategoryColor(project.category))}>
          {project.category}
        </Badge>
        <div className="absolute bottom-2 left-2 right-2 sm:bottom-4 sm:left-4 sm:right-4">
          <p className="text-[8px] sm:text-[10px] text-primary font-black uppercase tracking-[0.2em] mb-0.5 sm:mb-1 drop-shadow-md wrap-break-word">{project.domain || "Project"}</p>
          <h3 className="text-sm sm:text-lg font-black text-white leading-tight drop-shadow-lg wrap-break-word line-clamp-3">{project.name}</h3>
        </div>
      </div>

      <div className="p-3 sm:p-5 flex-1 flex flex-col justify-between gap-3 sm:gap-6">
        <div>
          <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap mb-2 sm:mb-4">
            <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-md sm:rounded-lg font-bold text-[8px] sm:text-[10px] uppercase tracking-widest">{project.subcategory}</Badge>
            {project.tags?.slice(0, 2).map((tag, i) => (
              <span key={i} className="text-[8px] sm:text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center before:content-['•'] before:mr-1 before:text-primary/50">{tag}</span>
            ))}
            {project.tags?.length > 2 && (
              <span className="text-[8px] sm:text-[10px] font-black text-muted-foreground bg-muted px-1.5 py-0.5 rounded-md">+{project.tags.length - 2}</span>
            )}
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
        <button
          aria-label={`View details for ${project.name}`}
          className="w-full px-5 py-2.5 bg-[#39687a] hover:bg-[#39687a]/90 text-white text-xs sm:text-sm font-bold uppercase tracking-widest rounded-xl shadow-sm hover:shadow transition-all active:scale-95 dark:bg-white dark:hover:bg-gray-100 dark:text-black cursor-pointer"
        >
          View Details
        </button>
      </div>
    </motion.div>
  );
};

export default StudentProjectCard;
