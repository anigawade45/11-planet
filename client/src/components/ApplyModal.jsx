import React, { useState, useEffect } from 'react';
import { useUser, useSignIn } from '@clerk/clerk-react';
import { useDropzone } from 'react-dropzone';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle, 
  SheetDescription,
  SheetFooter
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { 
  FileText, 
  Upload, 
  X, 
  CheckCircle2, 
  Loader2,
  Phone,
  Mail,
  User as UserIcon
} from 'lucide-react';
import { toast } from "sonner";
import axios from 'axios';

export default function ApplyModal({ isOpen, onClose, internshipId }) {
  const { user, isSignedIn } = useUser();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    motivation: ''
  });
  const [resumeFile, setResumeFile] = useState(null);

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

  // Dropzone setup
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: { 'application/pdf': ['.pdf'] },
    maxSize: 2 * 1024 * 1024, // 2MB
    onDrop: (accepted, rejected) => {
      if (rejected.length > 0) {
        const error = rejected[0].errors[0];
        if (error.code === 'file-too-large') {
          toast.error("File is too large. Max size is 2MB.");
        } else if (error.code === 'file-invalid-type') {
          toast.error("Invalid file type. Only PDF is allowed.");
        }
      } else {
        setResumeFile(accepted[0]);
      }
    }
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!resumeFile) {
       toast.error("Please upload your resume.");
       return;
    }

    if (formData.motivation.length < 200) {
       toast.error("Motivation letter must be at least 200 characters.");
       return;
    }

    setIsSubmitting(true);
    
    try {
      const submitData = new FormData();
      submitData.append('fullName', formData.fullName);
      submitData.append('email', formData.email);
      submitData.append('phone', formData.phone);
      submitData.append('motivation', formData.motivation);
      submitData.append('resume', resumeFile);
      submitData.append('internshipId', internshipId);

      // Simulated API call point as per instructions
      await axios.post(`/api/internships/${internshipId}/apply`, submitData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      toast.success("Application submitted successfully!");
      onClose();
      // Reset form
      setResumeFile(null);
      setFormData(prev => ({ ...prev, phone: '', motivation: '' }));
    } catch (error) {
      console.error("Submission error:", error);
      toast.error(error.response?.data?.message || "Failed to submit application. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Sheet open={isOpen} onOpenChange={onClose}>
      <SheetContent side="right" className="w-full sm:max-w-[540px] overflow-y-auto bg-background p-0 border-l border-border/50 shadow-2xl">
        <div className="h-full flex flex-col">
          {/* Custom Header Area */}
          <div className="p-6 md:p-8 pb-4 bg-gradient-to-br from-blue-600/5 to-transparent border-b border-border/50">
            <SheetHeader className="text-left">
               <div className="w-12 h-12 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-4 transition-transform hover:scale-110">
                  <FileText className="text-blue-500" size={24} />
               </div>
               <SheetTitle className="text-2xl md:text-3xl font-bold text-foreground tracking-tight">Apply for Internship</SheetTitle>
               <SheetDescription className="text-muted-foreground font-medium text-lg leading-snug">
                 Kickstart your career with 11-Planet. Fill in the details below to submit your application.
               </SheetDescription>
            </SheetHeader>
          </div>

          <form onSubmit={handleSubmit} className="flex-1 p-6 md:p-8 space-y-6 md:space-y-8">
            {/* Identity Group */}
            <div className="space-y-6">
              <div className="space-y-3">
                <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <UserIcon size={14} /> Full Name
                </Label>
                <Input 
                  value={formData.fullName}
                  onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                  placeholder="Your full name"
                  required
                  className="h-14 bg-secondary/50 border-border/50 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Mail size={14} /> Email Address
                </Label>
                <Input 
                  value={formData.email}
                  readOnly
                  className="h-14 bg-secondary/30 border-border/30 text-muted-foreground cursor-not-allowed rounded-xl"
                />
              </div>

              <div className="space-y-3">
                <Label className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
                  <Phone size={14} /> Phone Number
                </Label>
                <Input 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  placeholder="+91 00000 00000"
                  required
                  className="h-14 bg-secondary/50 border-border/50 rounded-xl focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
            </div>

            {/* Resume Upload */}
            <div className="space-y-3">
              <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Upload Resume (PDF)</Label>
              <div 
                {...getRootProps()} 
                className={`border-2 border-dashed rounded-[2rem] p-8 transition-all cursor-pointer flex flex-col items-center justify-center gap-3 ${
                  isDragActive ? 'border-blue-500 bg-blue-500/5' : 'border-border hover:border-blue-500/50 hover:bg-secondary/30'
                } ${resumeFile ? 'border-emerald-500/50 bg-emerald-500/5' : ''}`}
              >
                <input {...getInputProps()} />
                {resumeFile ? (
                  <>
                     <div className="p-4 bg-emerald-500/10 rounded-2xl text-emerald-500">
                        <CheckCircle2 size={32} />
                     </div>
                     <div className="text-center">
                        <p className="font-bold text-foreground line-clamp-1 max-w-[200px]">{resumeFile.name}</p>
                        <p className="text-xs text-muted-foreground">{(resumeFile.size / 1024).toFixed(1)} KB • Click to change</p>
                     </div>
                  </>
                ) : (
                  <>
                     <div className="p-4 bg-blue-600/10 rounded-2xl text-blue-500">
                        <Upload size={32} />
                     </div>
                     <div className="text-center">
                        <p className="font-bold text-foreground">Click or drag to upload</p>
                        <p className="text-xs text-muted-foreground uppercase font-black tracking-widest">Only PDF allowed (Max 2MB)</p>
                     </div>
                  </>
                )}
              </div>
            </div>

            {/* Motivation Letter */}
            <div className="space-y-3">
               <div className="flex justify-between items-center">
                  <Label className="text-sm font-bold uppercase tracking-widest text-muted-foreground">Motivation Letter</Label>
                  <span className={`text-[10px] font-bold ${formData.motivation.length < 200 ? 'text-blue-500' : 'text-emerald-500'}`}>
                    {formData.motivation.length} / 200 min
                  </span>
               </div>
               <Textarea 
                 value={formData.motivation}
                 onChange={(e) => setFormData({...formData, motivation: e.target.value})}
                 placeholder="Tell us why you're a great fit for this role... (Min 200 characters)"
                 className="min-h-[200px] bg-secondary/50 border-border/50 rounded-2xl p-6 focus:ring-2 focus:ring-blue-500/20 leading-relaxed"
                 required
               />
            </div>
          </form>

          <footer className="p-6 md:p-8 border-t border-border/50 bg-secondary/10 flex flex-col gap-4">
            <Button 
              type="submit"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full py-8 bg-blue-600 hover:bg-blue-700 text-white text-xl font-black rounded-2xl shadow-xl shadow-blue-500/20 active:scale-[0.98] transition-all disabled:opacity-50"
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
            <p className="text-center text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">
               By submitting, you agree to our recruitment terms
            </p>
          </footer>
        </div>
      </SheetContent>
    </Sheet>
  );
}
