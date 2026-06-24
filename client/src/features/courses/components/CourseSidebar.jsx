import React, { memo } from 'react';
import { CheckCircle2 } from 'lucide-react';

const CourseSidebar = memo(({ course, formattedPrice, handleEnrollClick, enrollmentStatus }) => {
  if (!course) return null;

  const isButtonDisabled = enrollmentStatus === 'Pending' || enrollmentStatus === 'Approved';

  const getButtonText = () => {
    if (enrollmentStatus === 'Pending') return 'Pending Approval';
    if (enrollmentStatus === 'Approved') return 'Enrolled';
    return 'Enroll Now';
  };

  return (
    <div className="hidden lg:block w-full">
      <div className="bg-card border border-border p-8 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex flex-col space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
        <div>
          <p className="text-muted-foreground font-bold mb-2 uppercase tracking-wider text-sm">Professional Certificate</p>
          <div className="flex items-baseline gap-2.5 flex-wrap">
            <h3 className="text-4xl font-extrabold text-foreground">
              {formattedPrice}
            </h3>
            {course.basePrice > 0 && course.discountedPrice < course.basePrice && (
              <span className="text-base font-medium text-muted-foreground line-through">
                ₹{course.basePrice}
              </span>
            )}
          </div>
        </div>

        <button
          onClick={handleEnrollClick}
          disabled={isButtonDisabled}
          className="w-full py-4 bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-2xl shadow-xl hover:shadow-primary/30 dark:bg-white dark:hover:bg-gray-100 dark:text-black active:scale-95 transition-all text-xl disabled:opacity-75 disabled:cursor-not-allowed"
        >
          {getButtonText()}
        </button>
        <p className="text-center text-sm font-semibold text-muted-foreground">14-day money-back guarantee</p>

        <div className="w-full h-px bg-border my-2"></div>

        <ul className="space-y-5 text-sm font-medium text-muted-foreground">
          <li className="flex items-start gap-4">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            <span>{course.duration ? `Time-limited access (${course.duration})` : 'Time-limited access'}</span>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            <span>Access on mobile and TV</span>
          </li>
          <li className="flex items-start gap-4">
            <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
            <span>Shareable certificate of completion</span>
          </li>
        </ul>
      </div>
    </div>
  );
});

export default CourseSidebar;
