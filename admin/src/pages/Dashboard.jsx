import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Briefcase, 
  FileText, 
  IndianRupee, 
  ArrowRight,
  UserPlus,
  Clock
} from 'lucide-react';
import { 
  LineChart, 
  Line, 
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
  const [stats, setStats] = useState({
    totalUsers: '8,432',
    activeInternships: '142',
    pendingApps: '56',
    totalRevenue: '₹4.2L'
  });

  // Mock fetch logic
  useEffect(() => {
    const fetchStats = async () => {
      // simulate API call: const { data } = await adminApi.get('/admin/stats');
      console.log("Refreshing dashboard stats...");
    };
    fetchStats();
    const interval = setInterval(fetchStats, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-6 duration-1000">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
          <p className="text-muted-foreground italic">Welcome to 11-Planet's central command.</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" className="rounded-xl">Export Report</Button>
          <Button className="rounded-xl shadow-lg shadow-primary/20">Global View</Button>
        </div>
      </div>

      {/* Top Row - Stats */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <StatCard 
          icon={Users} 
          label="Total Users" 
          value={stats.totalUsers} 
          change={12} 
          positive={true} 
          colorClass="text-blue-500"
        />
        <StatCard 
          icon={Briefcase} 
          label="Active Internships" 
          value={stats.activeInternships} 
          change={8} 
          positive={true} 
          colorClass="text-violet-500"
        />
        <StatCard 
          icon={FileText} 
          label="Pending Applications" 
          value={stats.pendingApps} 
          change={3} 
          positive={false} 
          colorClass="text-amber-500"
        />
        <StatCard 
          icon={IndianRupee} 
          label="Total Revenue" 
          value={stats.totalRevenue} 
          change={15} 
          positive={true} 
          colorClass="text-emerald-500"
        />
      </div>

      {/* Middle Row - Charts */}
      <div className="grid gap-6 lg:grid-cols-7">
        <div className="lg:col-span-4 bg-card border border-border rounded-[32px] p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-6">User Growth (Last 6 Months)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--muted))" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: 'hsl(var(--muted-foreground))' }} />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'hsl(var(--card))', borderRadius: '12px', border: '1px solid hsl(var(--border))' }}
                  itemStyle={{ color: 'hsl(var(--primary))', fontWeight: 'bold' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="users" 
                  stroke="hsl(var(--primary))" 
                  strokeWidth={4} 
                  dot={{ r: 6, fill: 'hsl(var(--primary))', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 8 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="lg:col-span-3 bg-card border border-border rounded-[32px] p-6 shadow-sm">
          <h3 className="text-lg font-bold mb-6">Internship Type Distribution</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row - Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent Applications */}
        <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">Recent Applications</h3>
            <Link to="/applications" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-4 flex-1">
            {[
              { name: 'Atharva Patil', role: 'Full Stack Dev', status: 'Pending', time: '2h ago' },
              { name: 'Sonal Verma', role: 'UI/UX Design', status: 'Approved', time: '5h ago' },
              { name: 'Rahul K.', role: 'Data Analysis', status: 'Pending', time: '1d ago' },
            ].map((app, i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-border transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-linear-to-br from-afb/20 to-bs/20 flex items-center justify-center font-bold text-xs text-primary">
                    {app.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{app.name}</p>
                    <p className="text-xs text-muted-foreground">{app.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Badge variant={app.status === 'Approved' ? 'success' : 'outline'} className="rounded-full">
                    {app.status}
                  </Badge>
                  <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">{app.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Sign-ups */}
        <div className="bg-card border border-border rounded-[32px] p-6 shadow-sm flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold">New Sign-ups</h3>
            <Link to="/users" className="text-sm font-bold text-primary hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-4 flex-1">
            {[
              { name: 'Priya S.', email: 'priya@example.com', joined: 'Mar 23, 2026' },
              { name: 'Karan J.', email: 'karan@example.com', joined: 'Mar 22, 2026' },
              { name: 'Mehzabin K.', email: 'meh@example.com', joined: 'Mar 21, 2026' },
            ].map((user, i) => (
              <div key={i} className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-transparent hover:border-border transition-all">
                <div className="w-12 h-12 rounded-full bg-linear-to-br from-dsb-1 to-dsb-2 flex items-center justify-center border border-white/5">
                  <UserPlus className="w-5 h-5 text-neon-cyan" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">{user.name}</p>
                  <p className="text-xs text-muted-foreground">{user.email}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1 text-[10px] text-muted-foreground uppercase font-black">
                    <Clock className="w-3 h-3" /> {user.joined}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
