import React, { memo } from 'react';
import { Star, Clock, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseCard = memo(({ course }) => {
  if (!course) return null;

  const {
    id: originalId,
    _id,
    title,
    tagline,
    posterUrl,
    rating,
    price,
    domain,
    level,
  } = course;

  const formattedPrice = price === 0 ? "Free" : `₹${price}`;

  const courseId = originalId || _id;

  return (
    <Link to={`/courses/${courseId}`} className="block h-full">
      <div className="group h-full bg-card hover:bg-muted/30 border border-border rounded-2xl md:rounded-3xl overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_rgba(0,0,0,0.1)] md:hover:-translate-y-2 flex flex-row md:flex-col">
        {/* Banner Image */}
        <div className="relative w-[35%] md:w-full aspect-square md:aspect-16/9 overflow-hidden shrink-0">
          <img
            src={posterUrl || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop"}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop";
            }}
          />
          <div className="absolute top-2 left-2 md:top-4 md:left-4">
            <span className="bg-background/90 backdrop-blur-md text-foreground text-[8px] md:text-[10px] font-black px-2 md:px-2.5 py-0.5 md:py-1 rounded-full uppercase tracking-tighter shadow-sm border border-border whitespace-nowrap">
              {domain}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-4 md:p-6 flex flex-col justify-center md:justify-start grow min-w-0">
          <div className="flex items-center justify-between mb-1.5 md:mb-3">
            <span className="text-[10px] md:text-xs font-bold text-primary px-1.5 md:px-2 py-0.5 md:py-1 bg-primary/10 rounded-md md:rounded-lg">
              {level}
            </span>
            <div className="flex items-center gap-1 text-[11px] md:text-sm font-bold text-amber-500 bg-amber-500/10 px-1.5 md:px-2 py-0.5 md:py-1 rounded-md md:rounded-lg">
              <Star className="w-3 md:w-4 h-3 md:h-4 fill-current" />
              {rating}
            </div>
          </div>

          <h3 className="text-base md:text-xl font-bold text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors line-clamp-2 leading-tight">
            {title}
          </h3>

          <p className="hidden sm:block text-muted-foreground text-sm line-clamp-1 md:line-clamp-2 mb-4 md:mb-6">
            {tagline}
          </p>

          <div className="mt-auto md:pt-6 md:border-t md:border-border flex items-center justify-between">
            <div className="flex flex-col">
              <span className="text-sm md:text-lg font-black text-foreground">
                {formattedPrice}
              </span>
              {course.basePrice > 0 && course.discountedPrice < course.basePrice && (
                <span className="text-[10px] md:text-xs font-bold text-muted-foreground line-through">
                  ₹{course.basePrice}
                </span>
              )}
            </div>
            <div className="ml-2">
              <span className="inline-flex items-center justify-center px-3 py-1.5 md:px-4 md:py-2 bg-primary text-primary-foreground hover:bg-primary/90 dark:bg-white dark:text-black dark:hover:bg-slate-200 text-[10px] md:text-xs font-bold rounded-lg transition-colors">
                View Details
              </span>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
});

export default CourseCard;
