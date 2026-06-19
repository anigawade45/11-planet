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
  Rocket,
  ShieldCheck,
  ChevronRight,
  Database
} from 'lucide-react';
import { cn } from '@/lib/utils';
import StatCard from '@/components/shared/StatCard';
import adminApi from '@/lib/adminApi';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Link, useNavigate } from 'react-router-dom';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell
} from 'recharts';

const activityData = [
  { day: 'Mon', Users: 12, Projects: 3 },
  { day: 'Tue', Users: 19, Projects: 5 },
  { day: 'Wed', Users: 32, Projects: 8 },
  { day: 'Thu', Users: 24, Projects: 6 },
  { day: 'Fri', Users: 35, Projects: 11 },
  { day: 'Sat', Users: 48, Projects: 15 },
  { day: 'Sun', Users: 55, Projects: 21 },
];

const professionData = [
  { name: 'Students', value: 580, color: '#00E0FF' },
  { name: 'Researchers', value: 320, color: '#a855f7' },
  { name: 'Professionals', value: 240, color: '#10b981' },
  { name: 'Institutions', value: 90, color: '#f59e0b' },
];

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

const Dashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState([
    { title: 'Total Users', value: '0', icon: Users, trend: 'up', trendValue: 0, iconColor: "text-neon-cyan" },
    { title: 'Active Internships', value: '0', icon: Briefcase, trend: 'up', trendValue: 0, iconColor: "text-emerald-400" },
    { title: 'Total Projects', value: '0', icon: FileText, trend: 'up', trendValue: 0, iconColor: "text-rose-400" },
    { title: 'Total Revenue', value: '₹0', icon: IndianRupee, trend: 'up', trendValue: 0, iconColor: "text-amber-400" },
  ]);

  const [recentUsers, setRecentUsers] = useState([]);
  const [recentProjects, setRecentProjects] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setIsLoading(true);
        // Fetch stats
        const statsRes = await adminApi.get('/admin/stats');
        if (statsRes.data.success) {
          const { totalUsers, activeInternships, totalProjects, totalRevenue } = statsRes.data.stats;
          
          const formatRevenue = (rev) => {
            if (!rev) return '₹0';
            if (typeof rev === 'string') {
              return rev.startsWith('₹') ? rev : `₹${rev}`;
            }
            return `₹${rev.toLocaleString()}`;
          };

          setStats([
            { title: 'Total Users', value: totalUsers?.toLocaleString() || '0', icon: Users, trend: 'up', trendValue: 12, iconColor: "text-neon-cyan" },
            { title: 'Active Internships', value: (activeInternships || 0).toString(), icon: Briefcase, trend: 'up', trendValue: 8, iconColor: "text-emerald-400" },
            { title: 'Total Projects', value: (totalProjects || 0).toString(), icon: FileText, trend: 'up', trendValue: 3, iconColor: "text-rose-400" },
            { title: 'Total Revenue', value: formatRevenue(totalRevenue), icon: IndianRupee, trend: 'up', trendValue: 15, iconColor: "text-amber-400" },
          ]);
        }

        // Fetch recent users
        const usersRes = await adminApi.get('/admin/users');
        if (usersRes.data.success) {
          // Sort descending by createdAt and take top 4
          const sortedUsers = usersRes.data.users.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 4);
          setRecentUsers(sortedUsers);
        }

        // Fetch recent projects
        const projectsRes = await adminApi.get('/projects');
        if (projectsRes.data && projectsRes.data.data) {
          // Sort descending by createdAt and take top 3
          const sortedProjects = projectsRes.data.data.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 3);
          setRecentProjects(sortedProjects);
        }

      } catch (error) {
        console.error("Failed to fetch dashboard data:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboardData();
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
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
      <div className="flex flex-col items-center justify-center h-full min-h-[60vh] gap-4">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 border-4 border-primary/10 rounded-full" />
          <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
        </div>
        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground animate-pulse">Initializing Dashboard...</p>
      </div>
    );
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-8 md:space-y-12 pb-20"
    >
      {/* Header Section */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Admin Dashboard</h1>
          <p className="text-muted-foreground italic mt-1">Real-time platform telemetry & operations.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/20 w-fit rounded-full">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400">System Online</span>
          </div>
          <Button 
            className="flex-1 sm:flex-none rounded-xl h-10 px-4 bg-primary hover:bg-primary/90 text-primary-foreground font-medium transition-all"
            onClick={() => window.location.reload()}
          >
            <Database className="w-4 h-4 mr-2" />
            Sync Data
          </Button>
        </div>
      </div>

      {/* Stats Grid - 2 columns on mobile, 4 on desktop */}
      <motion.div variants={itemVariants} className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6 lg:gap-8">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </motion.div>

      {/* Analytics Visualizations Section */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        {/* Activity Telemetry Chart Card */}
        <div className="lg:col-span-2 bg-card border border-border/50 rounded-3xl p-5 md:p-8 shadow-2xl shadow-primary/5 flex flex-col h-[400px] relative overflow-hidden group">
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

        {/* User Base Distribution Card */}
        <div className="bg-card border border-border/50 rounded-3xl p-5 md:p-8 shadow-2xl shadow-primary/5 flex flex-col h-[400px] relative overflow-hidden group">
          <div className="absolute bottom-0 right-0 w-48 h-48 bg-purple-500/5 rounded-full blur-[80px] pointer-events-none" />
          <div className="space-y-1 mb-6">
            <h2 className="text-xl font-black tracking-tighter text-foreground uppercase">Sector Allocation</h2>
            <p className="text-[9px] uppercase tracking-widest text-muted-foreground font-bold">User demographic categorization</p>
          </div>
          <div className="flex-grow flex items-center justify-center min-h-0 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={professionData}
                  cx="50%"
                  cy="45%"
                  innerRadius={65}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {professionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            {/* Center Label inside Donut */}
            <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-muted-foreground block leading-none mb-1">Total Initiates</span>
              <span className="text-2xl font-black text-foreground dark:text-white leading-tight">1,230</span>
            </div>
          </div>
          {/* Legend Grid */}
          <div className="grid grid-cols-2 gap-2 mt-auto pt-4 border-t border-border/30">
            {professionData.map((entry, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: entry.color }} />
                <div className="flex flex-col leading-none">
                  <span className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground">{entry.name}</span>
                  <span className="text-[11px] font-black text-foreground dark:text-white">{entry.value}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Dynamic Data Widgets */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
        
        {/* Recent Registrations Widget */}
        <motion.div variants={itemVariants} className="bg-card border border-border/50 rounded-3xl p-5 md:p-8 shadow-2xl shadow-primary/5 flex flex-col h-full relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-neon-cyan/10 transition-colors duration-700" />
          
          <div className="flex items-center justify-between mb-6 md:mb-8 relative z-10">
            <div className="space-y-1">
              <h2 className="text-xl md:text-2xl font-black tracking-tighter text-foreground dark:text-white uppercase leading-tight">
                New Initiates
              </h2>
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Latest registered users</p>
            </div>
            <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 hover:bg-primary/10 text-primary transition-all" onClick={() => navigate('/users')}>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-3 md:space-y-4 relative z-10 flex-1">
            {recentUsers.length > 0 ? recentUsers.map((user, i) => (
              <div key={i} className="group/item flex items-center justify-between p-3 md:p-4 rounded-2xl bg-muted/30 border border-border/30 hover:bg-muted/60 hover:border-border/60 transition-all cursor-default">
                <div className="flex items-center gap-3 md:gap-4 overflow-hidden">
                  <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl flex items-center justify-center bg-primary/10 text-primary font-black text-sm md:text-base shrink-0 group-hover/item:scale-105 transition-transform shadow-inner">
                    {user.username?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-sm font-black text-foreground truncate break-words">{user.username || 'N/A'}</span>
                    <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground truncate">{user.email || 'N/A'}</span>
                  </div>
                </div>
                <div className="flex flex-col items-end shrink-0 pl-2">
                  <Badge variant="outline" className="text-[8px] font-bold uppercase tracking-widest mb-1 bg-background">
                    {user.profession || 'User'}
                  </Badge>
                  <span className="text-[8px] font-black text-muted-foreground/60 uppercase tracking-widest">
                    {new Date(user.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center h-40 text-center border border-dashed border-border/50 rounded-2xl bg-muted/10">
                <ShieldCheck className="w-8 h-8 text-muted-foreground/30 mb-2" />
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">No recent users</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Recent Projects Widget */}
        <motion.div variants={itemVariants} className="bg-card border border-border/50 rounded-3xl p-5 md:p-8 shadow-2xl shadow-primary/5 flex flex-col h-full relative overflow-hidden group">
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-500/5 rounded-full blur-[100px] pointer-events-none group-hover:bg-rose-500/10 transition-colors duration-700" />
          
          <div className="flex items-center justify-between mb-6 md:mb-8 relative z-10">
            <div className="space-y-1">
              <h2 className="text-xl md:text-2xl font-black tracking-tighter text-foreground dark:text-white uppercase leading-tight">
                Latest Deployments
              </h2>
              <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-muted-foreground font-bold">Newly added capstones</p>
            </div>
            <Button variant="ghost" size="icon" className="rounded-xl h-10 w-10 hover:bg-rose-500/10 text-rose-500 transition-all" onClick={() => navigate('/projects')}>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
          
          <div className="space-y-3 md:space-y-4 relative z-10 flex-1">
            {recentProjects.length > 0 ? recentProjects.map((project, i) => (
              <div key={i} className="group/item flex items-center gap-3 md:gap-4 p-2 md:p-3 rounded-2xl bg-muted/30 border border-border/30 hover:bg-muted/60 hover:border-border/60 transition-all cursor-default">
                <img 
                  src={project.posterPath || "https://via.placeholder.com/150"} 
                  alt={project.name}
                  className="w-16 h-16 md:w-20 md:h-20 rounded-xl object-cover border border-border/50 group-hover/item:shadow-lg transition-all shrink-0"
                />
                <div className="flex flex-col flex-1 min-w-0 py-1">
                  <div className="flex justify-between items-start mb-1">
                    <span className="text-sm md:text-base font-black text-foreground line-clamp-1 leading-tight break-words pr-2">{project.name}</span>
                    <Badge className="bg-primary/10 text-primary border-none font-black px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0">
                      ₹{project.basePrice === 0 ? 'Free' : project.basePrice}
                    </Badge>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground truncate mb-1">
                    {project.domain || project.category}
                  </span>
                  <div className="flex items-center gap-2 mt-auto">
                    <span className="text-[8px] font-black uppercase tracking-widest bg-background border border-border/50 px-1.5 py-0.5 rounded text-muted-foreground">
                      {new Date(project.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            )) : (
              <div className="flex flex-col items-center justify-center h-40 text-center border border-dashed border-border/50 rounded-2xl bg-muted/10">
                <Rocket className="w-8 h-8 text-muted-foreground/30 mb-2" />
                <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">No recent projects</p>
              </div>
            )}
          </div>
        </motion.div>

      </div>
    </motion.div>
  );
};

export default Dashboard;
