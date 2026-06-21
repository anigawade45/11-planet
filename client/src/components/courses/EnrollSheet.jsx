import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";

const EnrollSheet = ({
  isOpen,
  onOpenChange,
  course,
  isEnrolled,
  enrollLoading,
  formattedPrice,
  handleConfirmEnrollment
}) => {
  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="bottom" className="sm:max-w-md sm:mx-auto sm:side-right sm:h-dvh h-[60dvh] rounded-t-3xl sm:rounded-none flex flex-col justify-between z-100">
        <div>
          <SheetHeader className="text-left mb-6">
            <SheetTitle className="text-2xl font-bold">Enroll Now</SheetTitle>
            <SheetDescription className="text-base">
              You are about to enroll in <span className="font-bold text-foreground">{course.title}</span>.
            </SheetDescription>
          </SheetHeader>

          {!isEnrolled && (
            <div className="space-y-4">
              <div className="flex justify-between items-center bg-muted p-4 rounded-xl border border-border">
                <span className="font-semibold text-foreground">Total Payable</span>
                <div className="flex flex-col items-end">
                  <span className="text-xl font-black">
                    {course.price === 0 ? <span className="text-emerald-500">Free</span> : formattedPrice}
                  </span>
                  {course.basePrice > 0 && course.discountedPrice < course.basePrice && (
                    <span className="text-xs text-muted-foreground line-through font-semibold">
                      Original: ₹{course.basePrice}
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>

        {isEnrolled ? (
          <div className="flex flex-col items-center justify-center py-10 space-y-6 animate-in fade-in zoom-in mb-auto h-full mt-10">
            <div className="w-20 h-20 bg-emerald-500/10 rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-emerald-500" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-foreground mb-2">You are enrolled!</h3>
              <p className="text-muted-foreground">Your learning journey begins now.</p>
            </div>
            <button
              onClick={() => onOpenChange(false)}
              className="w-full py-4 bg-foreground text-background font-bold rounded-xl hover:bg-foreground/90 transition-colors mt-8"
            >
              Go to Learning
            </button>
          </div>
        ) : (
          <SheetFooter className="mt-8 pt-4 pb-4">
            <button
              onClick={handleConfirmEnrollment}
              disabled={enrollLoading}
              className="w-full py-4 bg-primary text-primary-foreground font-black text-lg rounded-2xl shadow-xl hover:shadow-primary/25 hover:scale-[1.02] active:scale-95 transition-all disabled:opacity-70 disabled:hover:scale-100 flex items-center justify-center"
            >
              {enrollLoading ? 'Processing...' : 'Confirm Enrollment'}
            </button>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};

export default EnrollSheet;
