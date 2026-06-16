import React, { useState, useEffect } from 'react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import { Loader2, Download, FileText, User } from 'lucide-react';
import '../../styles/components/ResearchDetailDrawer.css';

const STATUS_OPTIONS = ["Draft", "Under Review", "Approved", "Rejected", "Published"];

const ResearchDetailDrawer = ({ open, onClose, submission, onSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [selectedStatus, setSelectedStatus] = useState('');
  const [feedback, setFeedback] = useState('');

  useEffect(() => {
    if (open && submission) {
      setSelectedStatus(submission.status || 'Draft');
      setFeedback(submission.feedback || '');
    }
  }, [open, submission]);

  if (!submission) return null;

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
    }
  };

  return (
    <Sheet open={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
      <SheetContent className="sm:max-w-xl border-l border-border bg-background text-slate-900 dark:text-slate-50 overflow-y-auto">
        <SheetHeader className="mb-6 mt-2">
          <div className="flex items-start justify-between gap-4">
            <SheetTitle className="text-xl font-bold leading-tight tracking-tight text-slate-900 dark:text-slate-50">
              {submission.title}
            </SheetTitle>
          </div>
          <SheetDescription className="text-muted-foreground pt-2">
            Submitted on {submission.submittedDate}
          </SheetDescription>
        </SheetHeader>

        <div className="research-drawer-container">
          
          {/* Metadata */}
          <div className="research-metadata">
            <div className="research-metadata-item">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Type</span>
              <Badge variant="outline" className="w-fit text-xs bg-background">{submission.documentType}</Badge>
            </div>
            <div className="research-metadata-item">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Current Status</span>
              <span className="font-medium text-sm text-slate-900 dark:text-slate-50">{submission.status}</span>
            </div>
            <div className="research-metadata-item col-span-2 sm:col-span-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Student</span>
              <div className="flex flex-col">
                <span className="font-medium text-sm text-primary">{submission.studentName}</span>
                <span className="text-xs text-muted-foreground">{submission.email}</span>
              </div>
            </div>
            <div className="research-metadata-item col-span-2 sm:col-span-1">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Guide</span>
              <span className="font-medium text-sm text-slate-900 dark:text-slate-50">{submission.guideName}</span>
            </div>
            {submission.coAuthors && submission.coAuthors.length > 0 && (
              <div className="research-metadata-item col-span-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Co-Authors</span>
                <span className="text-sm text-slate-900 dark:text-slate-50">{submission.coAuthors.join(', ')}</span>
              </div>
            )}
          </div>

          {/* Abstract */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Abstract</span>
            <div className="research-abstract text-slate-900 dark:text-slate-50">
              {submission.abstract || <span className="italic text-muted-foreground">No abstract provided.</span>}
            </div>
          </div>

          {/* PDF Viewer */}
          <div>
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Document</span>
            {submission.pdfUrl ? (
              <div className="flex flex-col gap-3">
                <div className="research-pdf-viewer h-[400px]">
                  <iframe src={submission.pdfUrl} width="100%" height="100%" title="PDF Viewer" />
                </div>
                <Button 
                  variant="outline" 
                  className="w-full h-10 gap-2 border-primary/20 hover:bg-primary/5 text-primary"
                  onClick={() => window.open(submission.pdfUrl, '_blank')}
                >
                  <Download className="w-4 h-4" /> Download PDF externally
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-32 border border-dashed border-border rounded-xl">
                <FileText className="w-8 h-8 text-muted-foreground mb-2 opacity-50" />
                <span className="text-sm text-muted-foreground">No document attached</span>
              </div>
            )}
          </div>

          {/* Action Section */}
          <div className="research-actions">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Update Status</span>
              <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                <SelectTrigger className="w-full h-11 bg-transparent text-slate-900 dark:text-slate-50 rounded-xl">
                  <SelectValue placeholder="Select Status" />
                </SelectTrigger>
                <SelectContent>
                  {STATUS_OPTIONS.map(status => (
                    <SelectItem key={status} value={status}>{status}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground mb-2 block">Feedback to Student/Guide</span>
              <textarea
                className="w-full flex min-h-[100px] rounded-xl border border-input bg-transparent text-slate-900 dark:text-slate-50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                placeholder="Leave comments or requested changes..."
              />
            </div>

            <Button 
              onClick={handleUpdate} 
              disabled={loading}
              className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold shadow-lg shadow-primary/20 transition-all mt-2"
            >
              {loading ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : null}
              Save Feedback & Update
            </Button>
          </div>

        </div>
      </SheetContent>
    </Sheet>
  );
};

export default ResearchDetailDrawer;
