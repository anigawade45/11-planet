import React, { useState, useEffect } from 'react';
import '@/styles/pages/Dashboard.css';

import { motion } from 'framer-motion';
import { 
  Users, 
  Briefcase, 
  FileText, 
  IndianRupee, 
  ArrowRight,
  UserPlus,
  Clock,
  Rocket
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  LineChart, 
  Line, 
  AreaChart,
  Area,
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart, 
  Pie, 
  Cell,
  Legend
} from 'recharts';
import StatCard from '@/components/shared/StatCard';
import adminApi from '@/lib/adminApi';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link } from 'react-router-dom';

const lineData = [
  { name: 'Oct', users: 400 },
  { name: 'Nov', users: 600 },
  { name: 'Dec', users: 800 },
  { name: 'Jan', users: 1200 },
  { name: 'Feb', users: 1500 },
  { name: 'Mar', users: 2100 },
];

const pieData = [
  { name: 'Online', value: 45 },
  { name: 'Offline', value: 35 },
  { name: 'Hybrid', value: 20 },
];
const COLORS = ['#6C96A2', '#39687A', '#03314C'];

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState([
    { title: 'Total Users', value: '0', icon: Users, trend: 'up', trendValue: 0, iconColor: "text-neon-cyan" },
    { title: 'Active Internships', value: '0', icon: Briefcase, trend: 'up', trendValue: 0, iconColor: "text-emerald-400" },
    { title: 'Pending Apps', value: '0', icon: FileText, trend: 'down', trendValue: 0, iconColor: "text-rose-400" },
    { title: 'Total Revenue', value: '₹0', icon: IndianRupee, trend: 'up', trendValue: 0, iconColor: "text-amber-400" },
  ]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await adminApi.get('/admin/stats');
        if (response.data.success) {
          const { totalUsers, activeInternships, pendingApplications, totalRevenue } = response.data.stats;
          setStats([
            { title: 'Total Users', value: totalUsers.toLocaleString(), icon: Users, trend: 'up', trendValue: 12, iconColor: "text-neon-cyan" },
            { title: 'Active Internships', value: activeInternships.toString(), icon: Briefcase, trend: 'up', trendValue: 8, iconColor: "text-emerald-400" },
            { title: 'Pending Apps', value: pendingApplications.toString(), icon: FileText, trend: 'down', trendValue: 3, iconColor: "text-rose-400" },
            { title: 'Total Revenue', value: totalRevenue, icon: IndianRupee, trend: 'up', trendValue: 15, iconColor: "text-amber-400" },
          ]);
        }
      } catch (error) {
        console.error("Failed to fetch dashboard stats:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full min-h-[60vh]">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
          <div className="absolute inset-0 border-4 border-t-neon-cyan rounded-full animate-spin" />
        </div>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-12 pb-20"
    >
      {/* Header Section */}
      <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 px-3 py-1 bg-neon-cyan/10 border border-neon-cyan/20 w-fit rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-pulse" />
            <span className="text-[10px] font-black uppercase tracking-[0.2em] text-neon-cyan">System Live</span>
          </div>
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter text-foreground dark:text-white uppercase leading-none">
            Admin <span className="text-gradient-white">Insights</span>
          </h1>
          <p className="text-cs/60 font-black uppercase tracking-[0.3em] text-[10px] md:text-xs italic">
            Navigating the 11-Planet digital ecosystem
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="rounded-2xl h-14 px-8 border-border/50 font-black uppercase tracking-widest text-xs hover:bg-muted/50 transition-all shadow-xl">
            Analytics Report
          </Button>
          <Button className="rounded-2xl h-14 px-8 bg-linear-to-br from-bs to-afb text-white font-black uppercase tracking-widest text-xs shadow-[0_0_30px_rgba(108,150,162,0.3)] border-none hover:scale-105 transition-all">
            Refresh Data
          </Button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </motion.div>

      {/* Charts & Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Growth Chart */}
        <motion.div variants={itemVariants} className="lg:col-span-2 unified-card bg-white/40 dark:bg-card/40 backdrop-blur-3xl p-8 border-border/50 dark:border-white/5 group">
          <div className="flex items-center justify-between mb-10">
            <div className="space-y-1">
              <h2 className="text-2xl font-black tracking-tighter text-foreground dark:text-white uppercase leading-none">
                Engagement Matrix
              </h2>
              <p className="text-[10px] uppercase tracking-[0.4em] text-muted-foreground/60 font-black italic">User growth velocity</p>
            </div>
            <div className="px-4 py-2 rounded-2xl bg-primary/10 border border-primary/20 text-[10px] font-black uppercase tracking-widest text-primary">
              Real-time Sync
            </div>
          </div>
          <div className="w-full h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={lineData}>
                <defs>
                  <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00E0FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00E0FF" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="lineStroke" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#00E0FF" />
                    <stop offset="100%" stopColor="#6C96A2" />
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: 'var(--foreground)', opacity: 0.4, fontWeight: 900, textTransform: 'uppercase' }} 
                  dy={20} 
                />
                <YAxis 
                  hide
                />
                <Tooltip 
                  cursor={{ stroke: 'rgba(0, 224, 255, 0.2)', strokeWidth: 2 }}
                  contentStyle={{ 
                    backgroundColor: 'rgba(255, 255, 255, 0.8)', 
                    borderRadius: '20px', 
                    border: '1px solid rgba(0, 224, 255, 0.2)',
                    backdropFilter: 'blur(20px)',
                    padding: '16px',
                    boxShadow: '0 20px 50px -12px rgba(0, 0, 0, 0.1)'
                  }}
                  itemStyle={{ color: 'var(--dsb-1)', fontWeight: 900, fontSize: '14px' }}
                  labelStyle={{ display: 'none' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="users" 
                  stroke="url(#lineStroke)" 
                  strokeWidth={4} 
                  fillOpacity={1} 
                  fill="url(#areaGradient)" 
                  animationDuration={2000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Activity Feed */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-black tracking-tighter text-foreground dark:text-white uppercase">
              Signals
            </h2>
            <Badge className="bg-white/5 text-cs border-white/10 uppercase tracking-widest p-2 px-3">Live Feed</Badge>
          </div>
          
          <div className="space-y-4">
            {[
              { text: 'New application from Atharva P.', time: '2 mins ago', icon: UserPlus, color: 'text-primary dark:text-neon-cyan', bg: 'bg-primary/5 dark:bg-white/5' },
              { text: 'Internship budget updated', time: '1 hour ago', icon: Briefcase, color: 'text-bs', bg: 'bg-bs/5 dark:bg-white/5' },
              { text: 'System backup complete', time: '5 hours ago', icon: Rocket, color: 'text-afb', bg: 'bg-afb/5 dark:bg-white/5' },
            ].map((activity, i) => (
              <div key={i} className="unified-card group hover:bg-muted/50 dark:hover:bg-white/5 transition-all p-5 flex gap-4 items-center bg-card/60 dark:bg-card/20 backdrop-blur-xl border-border/50 dark:border-white/5">
                <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border border-transparent group-hover:border-primary/30 dark:group-hover:border-neon-cyan/30 transition-all", activity.bg, activity.color)}>
                  <activity.icon className="w-5 h-5" />
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold tracking-tight text-foreground dark:text-cs group-hover:text-white transition-colors">{activity.text}</span>
                  <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{activity.time}</span>
                </div>
              </div>
            ))}
          </div>

          <Button variant="ghost" className="w-full h-14 rounded-2xl border border-dashed border-white/10 text-cs/50 hover:text-neon-cyan hover:border-neon-cyan/30 hover:bg-neon-cyan/5 transition-all uppercase tracking-widest font-black text-[10px]">
            Explore Command Logs
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
