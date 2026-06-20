import React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export default function InternshipDetailApplyCard({ internship, handleApply }) {
  return (
    <>
      {/* Desktop Sticky Sidebar Card */}
      <div className="hidden lg:block sticky top-[130px] w-full lg:w-[400px] shrink-0">
        <div className="bg-card border-2 border-border rounded-[2.5rem] p-10 shadow-[0_22px_60px_rgba(139,92,246,0.08)] space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="space-y-2">
            <p className="text-muted-foreground font-black uppercase tracking-[0.2em] text-[10px]">Stipend Package</p>
            <h3 className="text-4xl font-bold text-foreground">
              {internship.stipend}
            </h3>
          </div>

          <div className="w-full h-px bg-border/50"></div>

          <ul className="space-y-4 text-sm font-bold text-muted-foreground">
            <li className="flex items-center gap-4">
              <CheckCircle2 size={18} className="text-blue-500 shrink-0" />
              <span>Full Certificate of Completion</span>
            </li>
            <li className="flex items-center gap-4">
              <CheckCircle2 size={18} className="text-blue-500 shrink-0" />
              <span>Industry Project Experience</span>
            </li>
            <li className="flex items-center gap-4">
              <CheckCircle2 size={18} className="text-blue-500 shrink-0" />
              <span>Direct Mentorship Access</span>
            </li>
          </ul>

          <div className="space-y-4 pt-4">
            <Button 
              onClick={handleApply}
              className="w-full py-8 bg-primary hover:bg-primary/90 text-primary-foreground text-xl font-bold rounded-2xl shadow-xl transition-all active:scale-95 flex items-center justify-center dark:bg-white dark:hover:bg-gray-100 dark:text-black z-10 relative cursor-pointer group"
            >
              Apply Now
              <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <p className="text-center text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center justify-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              {internship.deadline ? (
                <>Ends on {new Date(internship.deadline).toLocaleDateString()}</>
              ) : (
                <>Apply ASAP</>
              )}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Fixed CTA Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-background/90 backdrop-blur-xl border-t border-border p-5 z-[50] flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.1)]">
        <div className="flex flex-col">
          <span className="text-[10px] font-black text-muted-foreground uppercase tracking-wider">Stipend</span>
          <span className="text-xl font-black text-foreground">{internship.stipend}</span>
        </div>
        <Button
          onClick={handleApply}
          className="px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground text-lg font-bold rounded-xl shadow-lg transition-all active:scale-95 dark:bg-white dark:hover:bg-gray-100 dark:text-black"
        >
          Apply Now
        </Button>
      </div>
    </>
  );
}
