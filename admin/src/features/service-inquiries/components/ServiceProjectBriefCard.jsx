import React from 'react';

const ServiceProjectBriefCard = ({ projectBrief }) => {
  return (
    <div className="unified-card p-6 space-y-3" id="service-project-brief-card">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
        Project Brief / Requirements Details
      </span>
      <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
        {projectBrief || "No project brief provided."}
      </p>
    </div>
  );
};

export default ServiceProjectBriefCard;
