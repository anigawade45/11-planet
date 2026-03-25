import React from 'react';
import { BookOpen } from 'lucide-react';

const CoursesHeader = () => {
  return (
    <div className="text-center mb-10 mt-4">
      <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4">
        < BookOpen className="w-8 h-8 text-primary" />
      </div>
      <h1 className="text-4xl md:text-5xl font-extrabold text-foreground mb-4 tracking-tight">
        Explore Our Courses
      </h1>
      <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
        Discover a wide range of top-notch courses designed to elevate your skills. From full-stack development to cloud architecture and design.
      </p>
    </div>
  );
};

export default CoursesHeader;
