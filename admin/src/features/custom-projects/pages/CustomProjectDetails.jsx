import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { ArrowLeft, FileText } from 'lucide-react';

// Refactored Custom Project details elements
import useCustomProjectDetails from '../hooks/useCustomProjectDetails';
import ProjectSummary from '../components/ProjectSummary';
import StudentInfoCard from '../components/StudentInfoCard';
import MetadataCard from '../components/MetadataCard';

// Shared Components
import ContactStatusBadge from '@/components/shared/ContactStatusBadge';
import SubmissionActionsCard from '@/components/shared/SubmissionActionsCard';

const CustomProjectDetailsSkeleton = () => {
  return (
    <div className="p-4 md:p-6 w-full max-w-none space-y-6 animate-pulse" id="custom-project-details-skeleton">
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
          {/* Project Name */}
          <div className="unified-card p-6 space-y-3">
            <div className="h-3 w-32 bg-muted dark:bg-white/10 rounded" />
            <div className="h-7 w-4/5 bg-muted dark:bg-white/10 rounded-lg" />
          </div>

          {/* Project Idea */}
          <div className="unified-card p-6 space-y-3">
            <div className="h-3 w-32 bg-muted dark:bg-white/10 rounded" />
            <div className="h-6 w-5/6 bg-muted dark:bg-white/10 rounded-lg" />
          </div>

          {/* Domain and Tech Stack */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="unified-card p-6 space-y-3">
              <div className="h-3 w-20 bg-muted dark:bg-white/10 rounded" />
              <div className="h-6 w-24 bg-muted dark:bg-white/10 rounded-md" />
            </div>
            <div className="unified-card p-6 space-y-3">
              <div className="h-3 w-20 bg-muted dark:bg-white/10 rounded" />
              <div className="h-6 w-32 bg-muted dark:bg-white/10 rounded-md" />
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
          {/* Student 1 Info Card */}
          <div className="unified-card p-6 space-y-4">
            <div className="h-5 w-36 bg-muted dark:bg-white/10 rounded-lg border-b border-border pb-3 w-full" />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, idx) => (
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

          {/* Student 2 Info Card */}
          <div className="unified-card p-6 space-y-4">
            <div className="h-5 w-36 bg-muted dark:bg-white/10 rounded-lg border-b border-border pb-3 w-full" />
            <div className="space-y-4">
              {Array.from({ length: 3 }).map((_, idx) => (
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

const CustomProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { submission, loading, handleStatusChange } = useCustomProjectDetails(id);

  useEffect(() => {
    if (submission) {
      document.title = `11-Planet | Custom Project: ${submission.projectName || 'Details'}`;
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', `Review details for the custom student project: "${submission.projectName || ''}" (${submission.domain || ''}) submitted by ${submission.student1Name || 'Student'} on 11-Planet.`);
    }
  }, [submission]);

  if (loading) {
    return <CustomProjectDetailsSkeleton />;
  }

  if (!submission) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] text-muted-foreground p-6" id="custom-project-details-not-found">
        <FileText className="w-12 h-12 mb-4 opacity-20" />
        <p className="text-lg font-semibold">Submission not found</p>
        <Button variant="outline" className="mt-4 rounded-xl" onClick={() => navigate('/custom-projects')} id="back-to-list-btn">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to submissions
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
      id="custom-project-details-main"
    >
      {/* Back button and title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6" id="custom-project-details-header">
        <div className="space-y-1">
          <Button 
            variant="ghost" 
            className="p-0 hover:bg-transparent text-primary font-bold flex items-center gap-2 mb-2"
            onClick={() => navigate('/custom-projects')}
            id="back-to-custom-projects-btn"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Custom Projects
          </Button>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">
            Custom Project Details
          </h1>
        </div>
        <div>
          <ContactStatusBadge status={submission.contactStatus} />
        </div>
      </div>

      {/* Main Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="custom-project-details-grid">
        {/* Left Side: Project details summary and outline viewer */}
        <ProjectSummary submission={submission} />

        {/* Right Side: Student details cards and Admin actions panel */}
        <div className="space-y-6" id="custom-project-details-right-panel">
          {/* Student 1 Info Card */}
          <StudentInfoCard
            studentIndex={1}
            name={submission.student1Name}
            email={submission.student1Email}
            phone={submission.student1Contact}
          />

          {/* Student 2 Info Card */}
          {submission.student2Name && (
            <StudentInfoCard
              studentIndex={2}
              name={submission.student2Name}
              email={submission.student2Email}
              phone={submission.student2Contact}
            />
          )}

          {/* Meta Info Card */}
          <MetadataCard
            domain={submission.domain}
            techStack={submission.techStack}
            createdAt={submission.createdAt}
          />

          {/* Admin Action Control Card */}
          <div id="custom-project-admin-actions-card">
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

export default CustomProjectDetails;
