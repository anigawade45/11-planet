import React from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Download, FileText, User, Mail, Phone, Layers, Calendar, Ban, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
<<<<<<< HEAD
import adminApi from '@/lib/adminApi';
import { Loader2, Download, FileText, User } from 'lucide-react';
=======
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
import '../../styles/components/ResearchDetailDrawer.css';

const ResearchDetailDrawer = ({ open, onClose, submission, onUpdateStatus }) => {
  if (!submission) return null;

<<<<<<< HEAD
  const handleUpdate = async () => {
    setLoading(true);
    try {
      const response = await adminApi.patch(`/admin/research/${submission.id}`, {
        status: selectedStatus,
        feedback: feedback
      });
      
      if (response.data.success) {
        toast.success('Research status updated successfully');
        if (onSuccess) onSuccess(response.data.research);
        onClose();
      }
    } catch(err) {
      console.error("Update failed:", err);
      toast.error('Failed to update status');
    } finally {
      setLoading(false);
=======
  const handleStatusChange = (newStatus) => {
    if (onUpdateStatus) {
      onUpdateStatus(submission.id, newStatus);
      if (newStatus === 'contacted') {
        toast.success("Inquiry successfully marked as Contacted");
      } else if (newStatus === 'discarded') {
        toast.info("Inquiry marked as Discarded");
      }
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
    }
  };

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent className="sm:max-w-xl border-l border-border bg-background text-slate-900 dark:text-slate-50 overflow-y-auto">
        <SheetHeader className="mb-6 mt-2">
          <div className="flex items-start justify-between gap-4">
            <SheetTitle className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
              Research Submission Details
            </SheetTitle>
          </div>
          <SheetDescription className="text-muted-foreground pt-1">
            Submitted on {submission.submittedDate}
          </SheetDescription>
        </SheetHeader>

        <div className="research-drawer-container">
          
          {/* Main Info Card */}
          <div className="bg-muted/30 border border-border/80 rounded-2xl p-5 space-y-4">
            <div className="flex justify-between items-center border-b border-border pb-2">
              <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50">
                Student Information
              </h3>
              <div>
                {submission.contactStatus === 'contacted' ? (
                  <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400 border-0 font-bold">
                    Contacted
                  </Badge>
                ) : submission.contactStatus === 'discarded' ? (
                  <Badge className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-0 font-bold">
                    Discarded
                  </Badge>
                ) : (
                  <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400 border-0 font-bold">
                    Not Contacted
                  </Badge>
                )}
              </div>
            </div>
            
            <div className="grid grid-cols-1 gap-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Full Name</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.fullName}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Email Address</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.email}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Contact Number</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.contactNo || "N/A"}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2 bg-primary/10 rounded-lg text-primary">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Domain Group</span>
                  <Badge variant="secondary" className="mt-0.5 px-2 py-0.5 text-xs font-semibold bg-primary/10 text-primary border-0 hover:bg-primary/15 rounded-md">
                    {submission.domain}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          {/* Research Topic & Title */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Proposed Topic / Title</span>
            <div className="p-4 bg-muted/20 border border-border/80 rounded-xl">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
                {submission.researchTopic}
              </h4>
            </div>
          </div>

          {/* Idea or Requirement */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Idea or Requirement Description</span>
            <div className="research-abstract text-slate-700 dark:text-slate-300 bg-muted/10 border border-border/80 rounded-xl p-4 text-sm leading-relaxed max-h-[180px] overflow-y-auto">
              {submission.message || <span className="italic text-muted-foreground">No description provided.</span>}
            </div>
          </div>

          {/* PDF Viewer / Attachment */}
          <div className="space-y-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Required Document / Outline</span>
            {submission.documentUrl ? (
              <div className="flex flex-col gap-3">
                <div className="research-pdf-viewer h-[260px]">
                  <iframe 
                    src={`https://docs.google.com/gview?url=${encodeURIComponent(submission.documentUrl)}&embedded=true`} 
                    width="100%" 
                    height="100%" 
                    title="PDF Viewer" 
                    className="border-0" 
                  />
                </div>
                <Button 
                  variant="outline" 
                  className="w-full h-10 gap-2 border-primary/20 hover:bg-primary/5 text-primary rounded-xl font-bold"
                  onClick={() => window.open(submission.documentUrl, '_blank')}
                >
                  <Download className="w-4 h-4" /> Open Document in New Tab
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-32 border border-dashed border-border rounded-xl">
                <FileText className="w-8 h-8 text-muted-foreground mb-2 opacity-50" />
                <span className="text-sm text-muted-foreground">No document attached</span>
              </div>
            )}
          </div>

          {/* Admin Action Buttons */}
          <div className="border-t border-border pt-5 mt-4 space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Admin Actions</span>
            <div className="flex gap-4">
              <Button
                variant="outline"
                className={`flex-1 h-11 rounded-xl font-bold border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 flex items-center justify-center gap-2 transition-all duration-200 ${
                  submission.contactStatus === 'discarded' 
                    ? 'bg-rose-100 text-rose-700 border-rose-300 ring-2 ring-rose-200/50' 
                    : ''
                }`}
                onClick={() => handleStatusChange('discarded')}
              >
                <Ban className="w-4 h-4" /> Discard Idea
              </Button>
              <Button
                variant="outline"
                className={`flex-1 h-11 rounded-xl font-bold border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 flex items-center justify-center gap-2 transition-all duration-200 ${
                  submission.contactStatus === 'contacted' 
                    ? 'bg-emerald-100 text-emerald-700 border-emerald-300 ring-2 ring-emerald-200/50' 
                    : ''
                }`}
                onClick={() => handleStatusChange('contacted')}
              >
                <CheckCircle className="w-4 h-4" /> Mark Contacted
              </Button>
            </div>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ResearchDetailDrawer;
