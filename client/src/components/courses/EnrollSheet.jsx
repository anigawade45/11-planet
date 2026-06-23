import React, { useState, useEffect } from 'react';
import { CheckCircle2, User, Mail, Phone } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetFooter,
} from "@/components/ui/sheet";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const EnrollSheet = ({
  isOpen,
  onOpenChange,
  course,
  isEnrolled,
  enrollLoading,
  formattedPrice,
  handleConfirmEnrollment,
  userProfile
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (isOpen && userProfile) {
      setFullName(userProfile.displayName || userProfile.fullName || '');
      setEmail(userProfile.email || '');
      setPhone(userProfile.profile?.contactNo || userProfile.phone || '');
    }
  }, [isOpen, userProfile]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!fullName || !email || !phone) return;
    handleConfirmEnrollment({ fullName, email, phone });
  };

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:max-w-[480px] h-full p-6 md:p-8 bg-background border-l border-border/50 shadow-2xl flex flex-col justify-between overflow-y-auto">
        <form onSubmit={handleSubmit} className="flex flex-col justify-between h-full w-full">
          <div>
            <SheetHeader className="text-left mb-6">
              <SheetTitle className="text-2xl font-bold">Enroll Now</SheetTitle>
              <SheetDescription className="text-base">
                You are about to enroll in <span className="font-bold text-foreground">{course.title}</span>.
              </SheetDescription>
            </SheetHeader>

            {!isEnrolled && (
              <div className="space-y-6">
                <div className="flex justify-between items-center bg-linear-to-br from-[#6c96a2]/15 to-[#39687a]/5 p-5 rounded-2xl border border-[#6c96a2]/20 shadow-xs">
                  <span className="font-bold text-foreground">Total Payable</span>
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

                <div className="space-y-5">
                  <div className="space-y-1.5">
                    <h4 className="font-black text-xs text-[#6c96a2] uppercase tracking-[0.2em]">Contact Information</h4>
                    <p className="text-xs text-muted-foreground font-semibold">Our team will use these details to contact you and confirm your enrollment.</p>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="enroll-name" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-[#6c96a2]" /> Full Name
                    </Label>
                    <div className="relative">
                      <Input
                        id="enroll-name"
                        type="text"
                        placeholder="Your full name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="h-12 bg-secondary/15 dark:bg-dsb-1/40 border border-border/50 focus-visible:ring-[#6c96a2]/40 rounded-xl font-bold pl-5 text-foreground placeholder:text-muted-foreground/50 placeholder:font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="enroll-email" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-[#6c96a2]" /> Email Address
                    </Label>
                    <div className="relative">
                      <Input
                        id="enroll-email"
                        type="email"
                        placeholder="Your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="h-12 bg-secondary/15 dark:bg-dsb-1/40 border border-border/50 focus-visible:ring-[#6c96a2]/40 rounded-xl font-bold pl-5 text-foreground placeholder:text-muted-foreground/50 placeholder:font-medium"
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="enroll-phone" className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-[#6c96a2]" /> Contact Number
                    </Label>
                    <div className="relative">
                      <Input
                        id="enroll-phone"
                        type="tel"
                        placeholder="Your phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="h-12 bg-secondary/15 dark:bg-dsb-1/40 border border-border/50 focus-visible:ring-[#6c96a2]/40 rounded-xl font-bold pl-5 text-foreground placeholder:text-muted-foreground/50 placeholder:font-medium"
                        required
                      />
                    </div>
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
                <h3 className="text-2xl font-bold text-foreground mb-2">Request Submitted!</h3>
                <p className="text-muted-foreground">Our team will contact you shortly to confirm your enrollment details.</p>
              </div>
              <button
                type="button"
                onClick={() => onOpenChange(false)}
                className="w-full py-4 bg-foreground text-background font-bold rounded-xl hover:bg-foreground/90 transition-colors mt-8"
              >
                Close
              </button>
            </div>
          ) : (
            <SheetFooter className="mt-8 pt-4 pb-4">
              <button
                type="submit"
                disabled={enrollLoading || !fullName || !email || !phone}
                className="w-full py-4 bg-linear-to-r from-[#6c96a2] to-[#39687a] text-white font-black text-base rounded-xl shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center cursor-pointer"
              >
                {enrollLoading ? 'Processing...' : 'Confirm Enrollment'}
              </button>
            </SheetFooter>
          )}
        </form>
      </SheetContent>
    </Sheet>
  );
};

export default EnrollSheet;
