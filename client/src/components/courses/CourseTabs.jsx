import React from 'react';

const CourseTabs = ({ tabs, activeTab, handleTabClick }) => {
  return (
    <div className="sticky top-[64px] md:top-[72px] z-40 w-full bg-background/95 backdrop-blur-md border-b border-border shadow-sm">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex overflow-x-auto hide-scrollbar gap-5 sm:gap-8">
          {tabs.map((tab) => (
            <button
              key={tab.name}
              onClick={() => handleTabClick(tab)}
              className={`py-3 sm:py-4 text-[13px] sm:text-base font-bold transition-all whitespace-nowrap border-b-[3px] ${activeTab === tab.name
                ? 'border-primary text-primary'
                : 'border-transparent text-muted-foreground hover:text-foreground hover:border-border'
                }`}
            >
              {tab.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CourseTabs;
