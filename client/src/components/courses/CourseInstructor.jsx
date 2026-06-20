import React from 'react';
import { Users, BookOpen } from 'lucide-react';

export default function CourseInstructor({ instructor }) {
  return (
    <>
      <div className="mb-8">
        <h3 className="text-3xl font-extrabold text-foreground inline-block border-b-4 border-primary pb-2 rounded-sm">Instructor</h3>
      </div>
      <div className="bg-card border border-border rounded-3xl p-8 max-w-3xl flex flex-col sm:flex-row gap-8 items-center sm:items-start shadow-sm hover:shadow-lg transition-shadow duration-300">
        <div className="w-40 h-40 rounded-full overflow-hidden border-4 border-muted shadow-xl shrink-0">
          <img
            src={instructor.photoUrl || "https://ui-avatars.com/api/?name=" + instructor.name}
            alt={instructor.name}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.src = "https://ui-avatars.com/api/?name=" + instructor.name }}
          />
        </div>
        <div className="text-center sm:text-left flex-grow">
          <h4 className="text-3xl font-bold text-foreground mb-2">{instructor.name}</h4>
          <p className="text-primary font-bold mb-4 text-lg">{instructor.title}</p>
          <div className="flex gap-4 items-center justify-center sm:justify-start mb-6 text-muted-foreground font-medium text-sm">
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> 400k+ Learners</span>
            <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> 12 Courses</span>
          </div>
          <p className="text-muted-foreground leading-relaxed text-base text-justify">
            {instructor.bio}
          </p>
        </div>
      </div>
    </>
  );
}
