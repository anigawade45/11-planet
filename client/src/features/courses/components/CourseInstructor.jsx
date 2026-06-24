import React, { useState } from 'react';
import { Users, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';

export default function CourseInstructor({ instructor }) {
  const [isExpanded, setIsExpanded] = useState(false);

  if (!instructor || !instructor.name) return null;

  const toggleExpand = () => setIsExpanded(!isExpanded);

  return (
    <div className="w-full">
      <div className="mb-4">
        <h3 className="text-2xl font-extrabold text-foreground inline-block border-b-4 border-primary pb-1 rounded-sm">Instructor</h3>
      </div>
      <div className="bg-card border border-border rounded-3xl p-6 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col">
        {/* Header: Photo, Name, Title */}
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-border shrink-0">
            <img
              src={instructor.photoUrl || "https://ui-avatars.com/api/?name=" + instructor.name}
              alt={instructor.name}
              className="w-full h-full object-cover"
              onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=" + instructor.name }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <h4 className="text-xl font-bold text-foreground truncate">{instructor.name}</h4>
            <p className="text-primary font-semibold text-sm line-clamp-1">{instructor.title}</p>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 text-muted-foreground font-medium text-xs border-y border-border/60 py-3 mb-4">
          <span className="flex items-center gap-1.5"><Users className="w-4 h-4 text-primary" /> 400k+ Learners</span>
          <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4 text-primary" /> 12 Courses</span>
        </div>

        {/* Bio */}
        <div>
          <p className={`text-muted-foreground leading-relaxed text-sm text-justify ${!isExpanded ? 'line-clamp-4' : ''}`}>
            {instructor.bio}
          </p>
          {instructor.bio && instructor.bio.length > 120 && (
            <button
              onClick={toggleExpand}
              className="mt-2 text-primary hover:text-primary/80 font-bold text-xs flex items-center gap-1 transition-colors"
            >
              {isExpanded ? (
                <>Read Less <ChevronUp className="w-3.5 h-3.5" /></>
              ) : (
                <>Read More <ChevronDown className="w-3.5 h-3.5" /></>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
