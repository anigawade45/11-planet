import React from 'react';

const CourseMobileCTA = ({ course, formattedPrice, handleEnrollClick, enrollmentStatus }) => {
  const isButtonDisabled = enrollmentStatus === 'Pending' || enrollmentStatus === 'Approved';

  const getButtonText = () => {
    if (enrollmentStatus === 'Pending') return 'Pending Approval';
    if (enrollmentStatus === 'Approved') return 'Enrolled';
    return 'Enroll Now';
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-2xl border-t border-border px-6 py-4 shadow-[0_-8px_30px_rgba(0,0,0,0.12)] z-50 flex items-center justify-between gap-4 animate-in slide-in-from-bottom-full duration-500">
      <div className="flex flex-col shrink-0">
        <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">Total Price</span>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-black text-foreground tabular-nums">
            {course.price === 0 ? <span className="text-emerald-500">Free</span> : formattedPrice}
          </span>
          {course.basePrice > 0 && course.discountedPrice < course.basePrice && (
            <span className="text-xs text-muted-foreground line-through font-bold">
              ₹{course.basePrice}
            </span>
          )}
        </div>
      </div>
      <button
        onClick={handleEnrollClick}
        disabled={isButtonDisabled}
        className="flex-1 py-3.5 bg-primary hover:bg-primary/90 text-primary-foreground dark:bg-white dark:hover:bg-gray-100 dark:text-black text-base font-black rounded-xl shadow-lg shadow-primary/20 transition-all active:scale-[0.97] text-center disabled:opacity-75 disabled:cursor-not-allowed"
      >
        {getButtonText()}
      </button>
    </div>
  );
};

export default CourseMobileCTA;
