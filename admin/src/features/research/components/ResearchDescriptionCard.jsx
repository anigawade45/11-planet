import React from 'react';

const ResearchDescriptionCard = ({ description }) => {
  return (
    <div className="unified-card p-6 space-y-3" id="research-desc-card">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
        Idea or Requirement Description
      </span>
      <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed whitespace-pre-wrap">
        {description || "No description provided."}
      </p>
    </div>
  );
};

export default ResearchDescriptionCard;
