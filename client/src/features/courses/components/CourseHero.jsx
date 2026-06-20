import React, { memo } from 'react';
import { Star, Users, Clock, ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const CourseHero = memo(({ course, shortDescription, formattedStudents, handleEnrollClick }) => {
  return (
    <div className="w-full bg-muted/30 dark:bg-background pt-24 pb-12 md:pt-32 md:pb-24 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 md:px-8 mb-6 md:mb-8 flex">
        <Link
          to="/courses"
          className="inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-primary transition-colors bg-background/50 backdrop-blur-sm px-4 py-2 rounded-lg border border-border/50"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to courses
        </Link>
      </div>
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex flex-col-reverse lg:flex-row gap-8 lg:gap-12 items-center lg:items-start">

        {/* Hero Content (Left side, ~60%) */}
        <div className="w-full lg:w-3/5 flex flex-col justify-center h-full text-center lg:text-left px-2 sm:px-0">
          <div className="inline-flex items-center justify-center lg:justify-start gap-2 mb-4 md:mb-6 font-bold text-muted-foreground text-[10px] sm:text-xs tracking-widest uppercase">
            <span>{course.domain}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-primary/80" />
            <span>{course.level} Specialization</span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black mb-6 leading-[1.2] lg:leading-[1.1] tracking-tight text-foreground">
            {course.title}
          </h1>

          <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl leading-relaxed mx-auto lg:mx-0 px-4 sm:px-0">
            {course.tagline}. {shortDescription}.
          </p>

          {/* Stats Row */}
          <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 sm:gap-6 text-sm md:text-base font-medium mb-10">
            <div className="flex items-center gap-1.5 text-amber-500 font-bold bg-amber-500/10 px-3 py-1.5 rounded-lg border border-amber-500/20">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
              <span className="text-base sm:text-lg">{course.rating || '4.8'}</span>
            </div>
            <div className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 sm:w-5 sm:h-5 opacity-70" />
                <span className="text-xs sm:text-sm">{formattedStudents} enrolled</span>
              </div>
              <span className="hidden sm:block opacity-30">•</span>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 sm:w-5 sm:h-5 opacity-70" />
                <span className="text-xs sm:text-sm">{course.duration}</span>
              </div>
            </div>
          </div>

          {/* Desktop Enroll CTA */}
          <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-4 lg:mb-0">
            <button
              onClick={handleEnrollClick}
              className="w-full sm:w-auto px-10 py-4 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold rounded-xl shadow-lg hover:shadow-primary/30 dark:bg-white dark:hover:bg-gray-100 dark:text-black transition-all active:scale-95 text-center"
            >
              Enroll Now
            </button>
            <p className="text-xs sm:text-sm font-medium text-muted-foreground">
              <span className="font-bold text-foreground">Starts today.</span> Financial aid available
            </p>
          </div>
        </div>

        {/* Poster Image (Right side, ~40%) */}
        <div className="w-full md:w-2/3 lg:w-2/5 aspect-video md:aspect-4/3 rounded-2xl md:rounded-3xl overflow-hidden shadow-2xl relative group border border-white/10 shrink-0">
          <img
            src={course.posterUrl || "https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2070&auto=format&fit=crop"}
            alt={course.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        </div>

      </div>
    </div>
  );
});

export default CourseHero;
