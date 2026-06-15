import React from 'react';
import CourseCard from './CourseCard';

const CoursesGrid = ({ courses }) => {
  return (
    <>
      <div className="mb-6 flex justify-between items-center px-1">
        <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
          Results
          <span className="bg-primary/10 text-primary text-sm px-2.5 py-0.5 rounded-full">
            {courses.length}
          </span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8">
        {courses.map((course) => (
          <CourseCard 
            key={course._id || course.id} 
            course={course}
          />
        ))}
      </div>
    </>
  );
};

export default CoursesGrid;
