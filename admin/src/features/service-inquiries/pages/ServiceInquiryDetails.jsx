import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import useServiceInquiryDetails from '../hooks/useServiceInquiryDetails';
import ServiceSpecificationsCard from '../components/ServiceSpecificationsCard';
import ServiceProjectBriefCard from '../components/ServiceProjectBriefCard';
import ServiceDocumentCard from '../components/ServiceDocumentCard';
import ServiceClientInfoCard from '../components/ServiceClientInfoCard';
import ContactStatusBadge from '@/components/shared/ContactStatusBadge';
import SubmissionActionsCard from '@/components/shared/SubmissionActionsCard';

const ServiceInquiryDetailsSkeleton = () => {
  return (
    <div className="p-4 md:p-6 w-full max-w-none space-y-6 animate-pulse" id="service-inquiry-details-skeleton">
      {/* Back button and title skeleton */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
        <div className="space-y-3 w-full md:w-2/3">
          <div className="h-4 w-48 bg-muted dark:bg-white/10 rounded-lg" />
          <div className="h-8 w-3/4 bg-muted dark:bg-white/10 rounded-xl" />
        </div>
        <div className="h-8 w-28 bg-muted dark:bg-white/10 rounded-xl" />
      </div>

      {/* Main Grid Layout Skeleton */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Side Skeleton */}
        <div className="lg:col-span-2 space-y-6">
          {/* Selected Service Details */}
          <div className="unified-card p-6 space-y-4">
            <div className="h-3 w-40 bg-muted dark:bg-white/10 rounded" />
            <div className="h-6 w-5/6 bg-muted dark:bg-white/10 rounded-lg" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              <div className="h-16 bg-muted/40 rounded-xl border border-border/50" />
              <div className="h-16 bg-muted/40 rounded-xl border border-border/50" />
            </div>
          </div>

          {/* Project Brief */}
          <div className="unified-card p-6 space-y-3">
            <div className="h-3 w-48 bg-muted dark:bg-white/10 rounded" />
            <div className="space-y-2">
              <div className="h-4 w-full bg-muted dark:bg-white/10 rounded" />
              <div className="h-4 w-5/6 bg-muted dark:bg-white/10 rounded" />
              <div className="h-4 w-4/5 bg-muted dark:bg-white/10 rounded" />
            </div>
          </div>

          {/* PDF Viewer */}
          <div className="unified-card p-6 space-y-4">
            <div className="h-3 w-48 bg-muted dark:bg-white/10 rounded" />
            <div className="border border-border rounded-xl bg-muted/40 h-[450px]" />
            <div className="h-11 w-full bg-muted dark:bg-white/10 rounded-xl" />
          </div>
        </div>

        {/* Right Side Skeleton */}
        <div className="space-y-6">
          {/* Client Info Card */}
          <div className="unified-card p-6 space-y-4">
            <div className="h-5 w-36 bg-muted dark:bg-white/10 rounded-lg border-b border-border pb-3 w-full" />
            <div className="space-y-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-muted dark:bg-white/10 rounded-lg shrink-0" />
                  <div className="space-y-1.5 w-full">
                    <div className="h-2.5 w-16 bg-muted dark:bg-white/10 rounded" />
                    <div className="h-4 w-2/3 bg-muted dark:bg-white/10 rounded" />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Control Card */}
          <div className="unified-card p-6 space-y-4">
            <div className="h-5 w-28 bg-muted dark:bg-white/10 rounded-lg border-b border-border pb-3 w-full" />
            <div className="h-3 w-5/6 bg-muted dark:bg-white/10 rounded" />
            <div className="flex flex-col gap-3 pt-2">
              <div className="h-11 w-full bg-muted dark:bg-white/10 rounded-xl" />
              <div className="h-11 w-full bg-muted dark:bg-white/10 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const ServiceInquiryDetails = () => {
  const {
    submission,
    loading,
    navigate,
    handleStatusChange
  } = useServiceInquiryDetails();

  useEffect(() => {
    if (submission) {
      document.title = `11-Planet | Inquiry: ${submission.serviceTitle || 'Details'}`;
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', `Review details for the client service request: "${submission.serviceTitle || ''}" submitted by ${submission.clientName || 'Client'} on 11-Planet.`);
    }
  }, [submission]);

  if (loading) {
    return <ServiceInquiryDetailsSkeleton />;
  }

  if (!submission) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground p-6" id="service-inquiry-details-not-found">
        <FileText className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-lg font-semibold">Service inquiry not found</p>
        <Button variant="outline" className="mt-4 rounded-xl" onClick={() => navigate('/service-inquiries')} id="back-to-list-btn">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to service inquiries
        </Button>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="p-4 md:p-6 w-full max-w-none space-y-6"
      id="service-inquiry-details-main"
    >
      {/* Back button and title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6" id="service-inquiry-details-header">
        <div className="space-y-1">
          <Button 
            variant="ghost" 
            className="p-0 hover:bg-transparent text-primary font-bold flex items-center gap-2 mb-2"
            onClick={() => navigate('/service-inquiries')}
            id="back-to-inquiries-btn"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Service Inquiries
          </Button>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
            Service Inquiry Details
          </h1>
        </div>
        <div>
          <ContactStatusBadge status={submission.contactStatus} />
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="service-inquiry-details-grid">
        {/* Left Side: Topic details, project brief and file viewer */}
        <div className="lg:col-span-2 space-y-6" id="service-inquiry-details-left-panel">
          <ServiceSpecificationsCard 
            serviceTitle={submission.serviceTitle} 
            budgetRange={submission.budgetRange} 
            timeline={submission.timeline} 
          />
          <ServiceProjectBriefCard projectBrief={submission.projectBrief} />
          <ServiceDocumentCard documentPath={submission.documentPath} documentName={submission.documentName} />
        </div>

        {/* Right Side: Client details and Admin actions */}
        <div className="space-y-6" id="service-inquiry-details-right-panel">
          <ServiceClientInfoCard submission={submission} />

          {/* Admin Action Control Card */}
          <div id="service-admin-actions-card">
            <SubmissionActionsCard 
              contactStatus={submission.contactStatus} 
              onStatusChange={handleStatusChange} 
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default ServiceInquiryDetails;
