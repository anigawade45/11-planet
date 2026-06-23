import React from 'react';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900/90 dark:bg-dsb-2/95 backdrop-blur-md border border-border/40 rounded-2xl p-4 shadow-2xl text-[10px] font-black uppercase tracking-wider text-slate-100">
        <p className="border-b border-white/10 pb-1.5 mb-1.5 text-slate-400 font-bold">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="flex items-center gap-2 mt-1">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: entry.color }} />
            {entry.name}: <span className="font-extrabold text-white ml-auto">{entry.value}</span>
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default CustomTooltip;
