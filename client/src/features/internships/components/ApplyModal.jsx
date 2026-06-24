import React, { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  FileText, 
  Loader2,
  Phone,
  Mail,
  User as UserIcon
} from 'lucide-react';
import { toast } from "sonner";
import { InternshipService } from '@/features/internships/services/internshipService';

export default function ApplyModal({ isOpen, onClose, internshipId }) {
  const { user } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: ''
  });

  // Sync with Clerk data when user is available
  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.fullName || '',
        email: user.primaryEmailAddress?.emailAddress || ''
      }));
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.fullName || !formData.email || !formData.phone) {
       toast.error("Please fill in all details.");
       return;
    }

    setIsSubmitting(true);
    
    try {
      const submitData = {
        fullName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        internshipId
      };

      const response = await InternshipService.applyForInternship(submitData);

      toast.success(response?.message || "Application submitted successfully!");
      onClose();
      // Reset form
      setFormData(prev => ({ ...prev, phone: '' }));
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(error.response?.data?.message || "Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-[480px] overflow-y-auto bg-background p-0 border-l border-border/50 shadow-2xl">
        <div className="h-full flex flex-col justify-between">
          <div>
            {/* Custom Header Area */}
            <div className="p-6 md:p-8 pb-4 bg-gradient-to-br from-[#6c96a2]/5 to-transparent border-b border-border/50 animate-in fade-in slide-in-from-top-1 duration-300">
              <SheetHeader className="text-left">
                 <div className="w-12 h-12 bg-[#6c96a2]/10 rounded-2xl flex items-center justify-center mb-4 transition-transform hover:scale-110">
                    <FileText className="text-[#6c96a2]" size={24} />
                 </div>
                 <SheetTitle className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">Apply for Internship</SheetTitle>
                 <SheetDescription className="text-muted-foreground font-medium text-sm leading-snug">
                   Fill in your contact information below to submit your application to the 11-Planet recruitment team.
                 </SheetDescription>
              </SheetHeader>
            </div>

            <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-300">
              {/* Identity Group */}
              <div className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                    <UserIcon size={14} className="text-[#6c96a2]" /> Full Name
                  </Label>
                  <Input 
                    value={formData.fullName}
                    onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                    placeholder="Your full name"
                    required
                    className="h-12 bg-secondary/15 dark:bg-dsb-1/45 border-border/50 focus-visible:ring-[#6c96a2]/40 rounded-xl font-bold pl-5 text-foreground placeholder:text-muted-foreground/50 placeholder:font-medium"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                    <Mail size={14} className="text-[#6c96a2]" /> Email Address
                  </Label>
                  <Input 
                    value={formData.email}
                    readOnly
                    className="h-12 bg-secondary/10 border-border/30 text-muted-foreground cursor-not-allowed rounded-xl font-bold pl-5"
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground flex items-center gap-1.5">
                    <Phone size={14} className="text-[#6c96a2]" /> Phone Number
                  </Label>
                  <Input 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    placeholder="+91 00000 00000"
                    required
                    className="h-12 bg-secondary/15 dark:bg-dsb-1/45 border-border/50 focus-visible:ring-[#6c96a2]/40 rounded-xl font-bold pl-5 text-foreground placeholder:text-muted-foreground/50 placeholder:font-medium"
                  />
                </div>
              </div>
            </form>
          </div>

          <footer className="p-6 md:p-8 border-t border-border/50 bg-secondary/5 flex flex-col gap-4">
            <Button 
              type="submit"
              onClick={handleSubmit}
              disabled={isSubmitting || !formData.fullName || !formData.phone}
              className="w-full py-4 bg-linear-to-r from-[#6c96a2] to-[#39687a] text-white font-black text-base rounded-xl shadow-lg hover:shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="mr-2 animate-spin" />
                  Submitting Application...
                </>
              ) : (
                "Submit Application"
              )}
            </Button>
            <p className="text-center text-[9px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
               By submitting, you agree to our recruitment terms
            </p>
          </footer>
        </div>
      </SheetContent>
    </Sheet>
  );
}
