import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Phone, 
  Layers, 
  Calendar, 
  Ban, 
  CheckCircle, 
  Download, 
  FileText,
  Loader2,
  Code
} from 'lucide-react';
import adminApi from '../lib/adminApi';

const CustomProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const response = await adminApi.get(`/admin/custom-projects/${id}`);
        if (response.data && response.data.success) {
          setSubmission(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch custom project details from backend", err);
        toast.error("Failed to load details from server");
      } finally {
        setLoading(false);
      }
    };
    fetchDetails();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground p-6">
        <Loader2 className="w-10 h-10 animate-spin mb-3 text-primary" />
        <span>Loading details from server...</span>
      </div>
    );
  }

  if (!submission) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground p-6">
        <FileText className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-lg font-semibold">Submission not found</p>
        <Button variant="outline" className="mt-4 rounded-xl" onClick={() => navigate('/custom-projects')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to submissions
        </Button>
      </div>
    );
  }

  const handleStatusChange = async (newStatus) => {
    try {
      const response = await adminApi.patch(`/admin/custom-projects/${id}/status`, {
        contactStatus: newStatus
      });
      if (response.data && response.data.success) {
        setSubmission(response.data.inquiry);
        if (newStatus === 'contacted') {
          toast.success("Inquiry successfully marked as Contacted");
        } else if (newStatus === 'discarded') {
          toast.info("Inquiry marked as Discarded");
        }
      }
    } catch (err) {
      console.error("Failed to update status in backend database", err);
      toast.error("Failed to update status");
    }
  };


  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return dateStr.substring(0, 10);
  };

  return (
    <div className="p-4 md:p-6 w-full max-w-none space-y-6">
      {/* Back button and title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-1">
          <Button 
            variant="ghost" 
            className="p-0 hover:bg-transparent text-primary font-bold flex items-center gap-2 mb-2"
            onClick={() => navigate('/custom-projects')}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Custom Projects
          </Button>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
            Custom Project Details
          </h1>
        </div>
        <div>
          {submission.contactStatus === 'contacted' ? (
            <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400 border-0 font-bold px-3 py-1 text-sm rounded-lg">
              Status: Contacted
            </Badge>
          ) : submission.contactStatus === 'discarded' ? (
            <Badge className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-0 font-bold px-3 py-1 text-sm rounded-lg">
              Status: Discarded
            </Badge>
          ) : (
            <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400 border-0 font-bold px-3 py-1 text-sm rounded-lg">
              Status: Not Contacted
            </Badge>
          )}
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side: Project details and file viewer */}
        <div className="lg:col-span-2 space-y-6">
          {/* Project Name */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              Project Name
            </span>
            <h2 className="text-2xl font-black text-slate-900 dark:text-slate-50 leading-tight">
              {submission.projectName || "N/A"}
            </h2>
          </div>

          {/* Project Idea */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              Project Idea
            </span>
            <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
              {submission.projectIdea}
            </h2>
          </div>

          {/* Domain and Tech Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                Domain
              </span>
              <Badge variant="secondary" className="px-3 py-1 text-sm font-semibold bg-primary/10 text-primary border-0 rounded-md">
                {submission.domain}
              </Badge>
            </div>
            <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
                Tech Stack
              </span>
              <p className="text-slate-700 dark:text-slate-300 text-sm font-semibold leading-relaxed">
                {submission.techStack || "Not specified"}
              </p>
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              Project Outline Document
            </span>
            {submission.documentPath ? (
              <div className="space-y-4">
                <div className="border border-border rounded-xl overflow-hidden bg-muted h-[450px]">
                  <iframe 
                    src={`https://docs.google.com/gview?url=${encodeURIComponent(submission.documentPath)}&embedded=true`} 
                    width="100%" 
                    height="100%" 
                    title="PDF Viewer" 
                    className="border-0" 
                  />
                </div>
                <Button 
                  variant="outline" 
                  className="w-full h-11 gap-2 border-primary/20 hover:bg-primary/5 text-primary rounded-xl font-bold"
                  onClick={() => window.open(submission.documentPath, '_blank')}
                >
                  <Download className="w-4 h-4" /> Open/Download Document Externally ({submission.documentName || "document"})
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-48 border border-dashed border-border rounded-xl bg-muted/20">
                <FileText className="w-10 h-10 text-muted-foreground mb-2 opacity-55" />
                <span className="text-sm text-muted-foreground">No document attached</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Student details and Admin actions */}
        <div className="space-y-6">
          {/* Student 1 Info Card */}
          <div className="bg-muted/30 border border-border/80 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
              Student 1 Information
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Full Name</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.student1Name}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Email Address</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50 block truncate">{submission.student1Email}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Contact Number</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.student1Contact || "N/A"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Student 2 Info Card */}
          <div className="bg-muted/30 border border-border/80 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
              Student 2 Information
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Full Name</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.student2Name}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Email Address</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50 block truncate">{submission.student2Email}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Contact Number</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.student2Contact || "N/A"}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Meta Info Card */}
          <div className="bg-muted/30 border border-border/80 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
              Project Metadata
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Layers className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Domain</span>
                  <Badge variant="secondary" className="mt-0.5 px-2.5 py-0.5 text-xs font-semibold bg-primary/10 text-primary border-0 rounded-md">
                    {submission.domain}
                  </Badge>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Code className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Tech Stack</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.techStack || "Not specified"}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Calendar className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Date of Request</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{formatDate(submission.createdAt)}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Admin Action Control Card */}
          <div className="bg-card border border-border rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
              Admin Actions
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Use these buttons to update the status of this request in the database.
            </p>
            
            <div className="flex flex-col gap-3 pt-2">
              <Button
                variant="outline"
                className={`w-full h-11 rounded-xl font-bold border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300 flex items-center justify-center gap-2 transition-all duration-200 ${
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
                className={`w-full h-11 rounded-xl font-bold border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300 flex items-center justify-center gap-2 transition-all duration-200 ${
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
      </div>
    </div>
  );
};

export default CustomProjectDetails;
