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
  DollarSign,
  Clock
} from 'lucide-react';
import adminApi from '../lib/adminApi';

const ServiceInquiryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [submission, setSubmission] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const response = await adminApi.get(`/admin/service-inquiries/${id}`);
        if (response.data && response.data.success) {
          setSubmission(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch service inquiry details from backend", err);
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
        <p className="text-lg font-semibold">Service inquiry not found</p>
        <Button variant="outline" className="mt-4 rounded-xl" onClick={() => navigate('/service-inquiries')}>
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to service inquiries
        </Button>
      </div>
    );
  }

  const handleStatusChange = async (newStatus) => {
    try {
      const response = await adminApi.patch(`/admin/service-inquiries/${id}/status`, {
        contactStatus: newStatus
      });
      if (response.data && response.data.success) {
        setSubmission(response.data.inquiry);
        if (newStatus === 'contacted') {
          toast.success("Service inquiry successfully marked as Contacted");
        } else if (newStatus === 'discarded') {
          toast.info("Service inquiry marked as Discarded");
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
            onClick={() => navigate('/service-inquiries')}
          >
            <ArrowLeft className="w-4 h-4" /> Back to Service Inquiries
          </Button>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
            Service Inquiry Details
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
        {/* Left Side: Topic details, project brief and file viewer */}
        <div className="lg:col-span-2 space-y-6">
          {/* Selected Service Details */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              Selected Service & Specifications
            </span>
            <div className="flex flex-col gap-4">
              <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
                {submission.serviceTitle}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3 bg-muted/30 p-3.5 rounded-xl border border-border/50">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Budget Estimate</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">{submission.budgetRange || "Not Specified"}</span>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-muted/30 p-3.5 rounded-xl border border-border/50">
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Expected Timeline</span>
                    <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">{submission.timeline || "Not Specified"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Project Brief */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              Project Brief / Requirements Details
            </span>
            <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
              {submission.projectBrief || "No project brief provided."}
            </p>
          </div>

          {/* PDF Viewer */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm space-y-4">
            <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
              Reference Document / Wireframes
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
                <span className="text-sm text-muted-foreground">No reference document attached</span>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Client details and Admin actions */}
        <div className="space-y-6">
          {/* Client Info Card */}
          <div className="bg-muted/30 border border-border/80 rounded-2xl p-6 space-y-4">
            <h3 className="text-base font-black tracking-tight text-slate-900 dark:text-slate-50 border-b border-border pb-3">
              Client Information
            </h3>
            
            <div className="space-y-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Client Name</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.clientName}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Mail className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Email Address</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50 block truncate">{submission.clientEmail}</span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Contact Number</span>
                  <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.clientContact || "N/A"}</span>
                </div>
              </div>

              {submission.companyName && (
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-primary/10 rounded-lg text-primary">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">Company / Organization</span>
                    <span className="font-semibold text-slate-900 dark:text-slate-50">{submission.companyName}</span>
                  </div>
                </div>
              )}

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

export default ServiceInquiryDetails;
