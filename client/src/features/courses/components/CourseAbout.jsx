import React from 'react';
import { CheckCircle2, Globe, BarChart, Award, ShieldCheck } from 'lucide-react';

const CourseAbout = ({ course, aboutRef }) => {
  return (
    <div ref={aboutRef} className="scroll-mt-40 px-2 sm:px-0">
      <h3 className="text-2xl sm:text-3xl font-extrabold text-foreground mb-4 sm:mb-6 inline-block border-b-4 border-primary pb-2 rounded-sm">About This Course</h3>
      <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-4xl mb-8 sm:mb-10">
        {course.description}
      </p>

      {course.objectives && course.objectives.length > 0 && (
        <div className="mb-8 sm:mb-10">
          <h4 className="text-xl sm:text-2xl font-bold text-foreground mb-4">Course Objectives</h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {course.objectives.map((obj, i) => (
              <div key={i} className="flex items-start gap-3 bg-muted/30 border border-border p-3.5 rounded-2xl">
                <div className="w-2 h-2 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-foreground font-medium text-[14px] sm:text-[15px] leading-relaxed">{obj}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="bg-muted/50 border border-border p-5 sm:p-8 rounded-2xl sm:rounded-3xl">
        <h4 className="text-xl sm:text-2xl font-bold text-foreground mb-5 sm:mb-6">What you'll learn</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3 sm:gap-y-4 gap-x-6">
          {(course.learnings || []).map((item, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-500 shrink-0 mt-1" />
              <span className="text-foreground font-medium text-[14px] sm:text-[15px] leading-relaxed">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Facts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 mt-10">
        <div className="flex items-start gap-4 group">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <Globe className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <p className="font-bold text-foreground text-base sm:text-lg">100% online</p>
            <p className="text-muted-foreground text-xs sm:text-sm">Start instantly and learn at your own schedule.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 group">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <BarChart className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <p className="font-bold text-foreground text-base sm:text-lg">Flexible deadlines</p>
            <p className="text-muted-foreground text-xs sm:text-sm">Reset deadlines in accordance to your schedule.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 group">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <Award className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <p className="font-bold text-foreground text-base sm:text-lg">Shareable Certificate</p>
            <p className="text-muted-foreground text-xs sm:text-sm">Earn a certificate upon completion.</p>
          </div>
        </div>
        <div className="flex items-start gap-4 group">
          <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
            <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>
          <div>
            <p className="font-bold text-foreground text-base sm:text-lg">{course.level} Level</p>
            <p className="text-muted-foreground text-xs sm:text-sm">No prior experience required.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseAbout;
