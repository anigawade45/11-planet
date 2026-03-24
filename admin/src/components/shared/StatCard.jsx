import React from 'react';
import '@/styles/shared/StatCard.css';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const StatCard = ({ title, value, icon: Icon, trend, trendValue, iconColor = "text-primary" }) => {
  const isPositive = trend === 'up';

  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className="unified-card group cursor-pointer relative overflow-hidden"
    >
      <div className="p-6 md:p-8 flex flex-col h-full gap-8 relative z-10">
        <div className="flex items-center justify-between">
          <div className={cn(
            "w-14 h-14 rounded-2xl flex items-center justify-center border-2 transition-all duration-500",
            "bg-white/50 dark:bg-white/5 border-border/50 dark:border-white/10 group-hover:border-primary/50 dark:group-hover:border-neon-cyan/50 group-hover:shadow-[0_0_25px_rgba(0,224,255,0.25)]"
          )}>
            <Icon className={cn("w-7 h-7", iconColor)} />
          </div>
          <div className={cn(
            "flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest",
            isPositive 
              ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20" 
              : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"
          )}>
            {isPositive ? <TrendingUp className="w-3.5 h-3.5" /> : <TrendingDown className="w-3.5 h-3.5" />}
            {trendValue}%
          </div>
        </div>

        <div className="space-y-2">
          <h3 className="text-xs font-black uppercase tracking-[0.3em] text-muted-foreground transition-colors group-hover:text-primary dark:group-hover:text-neon-cyan leading-none">
            {title}
          </h3>
          <p className="text-4xl md:text-5xl font-black text-foreground dark:text-white tracking-tighter leading-none transition-all group-hover:tracking-normal">
            {value}
          </p>
        </div>

        {/* Floating Background Glow */}
        <div className={cn(
          "absolute -bottom-12 -right-12 w-32 h-32 blur-3xl rounded-full opacity-10 group-hover:opacity-20 transition-all duration-700",
          iconColor.replace('text-', 'bg-')
        )} />
      </div>
    </motion.div>
  );
};

export default StatCard;
