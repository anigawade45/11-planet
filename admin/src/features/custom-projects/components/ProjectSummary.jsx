import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { FileText, Download } from 'lucide-react';

const ProjectSummary = ({ submission }) => {
  return (
    <div className="lg:col-span-2 space-y-6" id="custom-project-details-left-panel">
      {/* Project Name */}
      <div className="unified-card p-6 space-y-3" id="custom-project-name-card">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
          Project Name
        </span>
        <h2 className="text-2xl font-black text-slate-900 dark:text-slate-50 leading-tight">
          {submission.projectName || "N/A"}
        </h2>
      </div>

      {/* Project Idea */}
      <div className="unified-card p-6 space-y-3" id="custom-project-idea-card">
        <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
          Project Idea
        </span>
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
          {submission.projectIdea}
        </h2>
      </div>

      {/* Domain and Tech Stack */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4" id="custom-project-tech-grid">
        <div className="unified-card p-6 space-y-3" id="custom-project-domain-card">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
            Domain
          </span>
          <Badge variant="secondary" className="px-3 py-1 text-sm font-semibold bg-primary/10 text-primary border-0 rounded-md">
            {submission.domain}
          </Badge>
        </div>
        <div className="unified-card p-6 space-y-3" id="custom-project-stack-card">
          <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
            Tech Stack
          </span>
          <p className="text-slate-700 dark:text-slate-300 text-sm font-semibold leading-relaxed">
            {submission.techStack || "Not specified"}
          </p>
        </div>
      </div>

      {/* PDF Outline Viewer */}
      <div className="unified-card p-6 space-y-4" id="custom-project-doc-card">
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
              id="open-download-document-btn"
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
  );
};

export default ProjectSummary;
