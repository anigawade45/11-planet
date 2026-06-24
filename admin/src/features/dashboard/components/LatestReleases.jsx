import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Rocket } from 'lucide-react';
import { motion } from 'framer-motion';

const LatestReleases = ({ recentItems, itemVariants }) => {
  return (
    <motion.div variants={itemVariants} className="unified-card p-5 md:p-8 flex flex-col h-full relative overflow-hidden group">
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-rose-500/10 transition-colors duration-700" />
      
      <div className="flex items-center justify-between mb-6 md:mb-8 relative z-10">
        <div className="space-y-1">
          <h2 className="text-xl md:text-2xl font-black tracking-tighter text-foreground dark:text-white uppercase leading-tight">
            Latest Releases
          </h2>
          <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Newly added Course & Internship</p>
        </div>
      </div>
      
      <div className="space-y-3 md:space-y-4 relative z-10 flex-1">
        {recentItems.length > 0 ? recentItems.map((item, i) => (
          <div key={i} className="group/item flex items-center gap-3 md:gap-4 p-3 rounded-2xl bg-slate-500/5 dark:bg-white/5 border border-border/25 dark:border-white/5 hover:bg-slate-500/10 dark:hover:bg-white/10 hover:border-primary/30 dark:hover:border-neon-cyan/30 hover:-translate-y-0.5 transition-all duration-300 cursor-default">
            <img 
              src={item.posterUrl || "https://via.placeholder.com/150"} 
              alt={item.name}
              className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover border border-border/50 group-hover/item:shadow-lg transition-all shrink-0"
            />
            <div className="flex flex-col flex-1 min-w-0 py-1">
              <div className="flex justify-between items-start mb-1">
                <div className="flex items-center gap-2">
                  <span className="text-sm md:text-base font-black text-foreground line-clamp-1 leading-tight wrap-break-word pr-2">{item.name}</span>
                  <Badge className="bg-primary/10 text-primary border-none font-bold px-2 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0">
                    {item.type}
                  </Badge>
                </div>
                <Badge className="bg-primary/10 text-primary border-none font-black px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0">
                  {item.badgeText}
                </Badge>
              </div>
              <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground truncate mb-1">
                {item.domain} {item.extraDetail ? `• ${item.extraDetail}` : ''}
              </span>
              <div className="flex items-center gap-2 mt-auto">
                <span className="text-[8px] font-black uppercase tracking-widest bg-background border border-border/50 px-1.5 py-0.5 rounded text-muted-foreground">
                  Released: {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>
        )) : (
          <div className="flex flex-col items-center justify-center h-40 text-center border border-dashed border-border/50 rounded-2xl bg-muted/10">
            <Rocket className="w-8 h-8 text-muted-foreground/30 mb-2" />
            <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">No recent releases found</p>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default LatestReleases;
