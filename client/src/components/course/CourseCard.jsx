import { Link, useNavigate } from 'react-router-dom';
import { Star, Users, Clock } from 'lucide-react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import '@/features/courses/styles/CourseCard.css';

const CourseCard = ({
  id,
  title,
  tagline,
  domain,
  level,
  duration,
  price,
  poster,
  rating,
  studentsEnrolled
}) => {
  const navigate = useNavigate();

  // Determine badge color based on level
  const getLevelColor = (courseLevel) => {
    switch (courseLevel?.toLowerCase()) {
      case 'beginner': return 'bg-emerald-500 text-white';
      case 'intermediate': return 'bg-blue-500 text-white';
      case 'advanced': return 'bg-violet-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <Link to={`/courses/${id}`} className="block h-full">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -4, boxShadow: '0 12px 40px rgba(91,33,182,0.2)' }}
        className="group flex flex-col h-full bg-card text-card-foreground border border-border rounded-2xl overflow-hidden shadow-sm hover:border-primary/50 transition-colors duration-300 text-left"
      >
      {/* Poster Image Container (16:9 ratio) */}
      <div className="relative aspect-video w-full overflow-hidden bg-muted">
        <img
          src={poster}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
          loading="lazy"
        />

        {/* Overlay gradient for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none"></div>

        {/* Level Badge (Top-Right Overlay) */}
        <div className={`absolute top-3 right-3 px-3 py-1 rounded-full text-xs font-bold tracking-wide shadow-md ${getLevelColor(level)}`}>
          {level}
        </div>

        {/* Domain Badge (Optional Top-Left) */}
        <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium border border-white/10">
          {domain}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col flex-grow">

        {/* Title */}
        <h3 className="text-xl font-bold mb-1.5 line-clamp-2 leading-tight group-hover:text-primary transition-colors">
          {title}
        </h3>

        {/* Tagline (1 line, muted) */}
        <p className="text-sm text-muted-foreground truncate mb-5">
          {tagline}
        </p>

        {/* Stats Row */}
        <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-5">
          <div className="flex items-center font-semibold text-amber-500 bg-amber-500/10 px-2 py-0.5 rounded-md">
            <Star className="w-4 h-4 fill-current mr-1" />
            {rating}
          </div>
          <div className="flex items-center gap-1.5 opacity-90">
            <Users className="w-4 h-4 opacity-70" />
            <span>{studentsEnrolled}</span>
          </div>
          <div className="flex items-center gap-1.5 opacity-90 text-xs text-muted-foreground/80">
            <Clock className="w-4 h-4 opacity-70" />
            <span>{duration}</span>
          </div>
        </div>

        {/* Spacer to align footer at the bottom */}
        <div className="flex-grow"></div>

        <div className="w-full h-px bg-border my-4"></div>

        {/* Footer: Price & Enroll Button */}
        <div className="flex items-center justify-between mt-auto">
          {/* Price Tag */}
          <div>
            {price === 0 || price === "0" || !price ? (
              <span className="text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-lg text-sm font-bold shadow-sm">
                Free
              </span>
            ) : (
              <span className="font-bold text-xl inline-flex items-baseline text-card-foreground">
                ₹{price}
              </span>
            )}
          </div>

          {/* Enroll Now Button */}
          <span
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              navigate(`/courses/${id}?enroll=true`);
            }}
            className="px-5 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all active:scale-95 flex items-center gap-2 dark:bg-white dark:hover:bg-gray-100 dark:text-black z-10 relative cursor-pointer"
          >
            Enroll Now
          </span>
        </div>
      </div>
      </motion.div>
    </Link>
  );
};

export default CourseCard;
