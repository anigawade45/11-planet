import React from 'react';

const ResearchTopicCard = ({ topic }) => {
  return (
    <div className="unified-card p-6 space-y-3" id="research-topic-card">
      <span className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground block">
        Proposed Topic / Title
      </span>
      <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 leading-relaxed">
        {topic}
      </h2>
    </div>
  );
};

export default ResearchTopicCard;
