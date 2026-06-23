import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip
} from 'recharts';
import CustomTooltip from './CustomTooltip';

const TelemetryChart = ({ activityData }) => {
  return (
    <div className="lg:col-span-3 unified-card p-5 md:p-8 flex flex-col h-[400px] relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="flex items-center justify-between mb-6">
        <div className="space-y-1">
          <h2 className="text-xl font-black tracking-tighter text-foreground uppercase">System Telemetry</h2>
          <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">Daily user registrations & projects</p>
        </div>
        <div className="flex gap-2">
          <span className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-wider text-neon-cyan bg-neon-cyan/10 px-2.5 py-1 rounded-md">
            <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan" /> Users
          </span>
          <span className="flex items-center gap-1.5 text-[8px] font-black uppercase tracking-wider text-rose-400 bg-rose-400/10 px-2.5 py-1 rounded-md">
            <span className="w-1.5 h-1.5 rounded-full bg-rose-400" /> Projects
          </span>
        </div>
      </div>
      <div className="flex-1 w-full min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={activityData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#00E0FF" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#00E0FF" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorProjects" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2}/>
                <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(108, 150, 162, 0.08)" />
            <XAxis dataKey="day" stroke="rgba(108, 150, 162, 0.4)" fontSize={9} tickLine={false} />
            <YAxis stroke="rgba(108, 150, 162, 0.4)" fontSize={9} tickLine={false} />
            <Tooltip content={<CustomTooltip />} />
            <Area type="monotone" dataKey="Users" stroke="#00E0FF" strokeWidth={3} fillOpacity={1} fill="url(#colorUsers)" />
            <Area type="monotone" dataKey="Projects" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorProjects)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default TelemetryChart;
