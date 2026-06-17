import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow
} from '@/components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Loader2, Search, FileText, Phone, Calendar } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import { researchData } from '../data/research';
import ResearchDetailDrawer from '../components/research/ResearchDetailDrawer';
import '../styles/pages/Research.css';

const Research = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');

  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await adminApi.get('/admin/research');
        if (response.data.success) {
          const mapped = response.data.research.map(r => ({
            id: r._id,
            studentName: "Student", // We might need to link this to a real user later
            documentType: r.domain || "Research Paper",
            title: r.title,
            submittedDate: new Date(r.createdAt).toLocaleDateString(),
            guideName: r.guide,
            status: r.status,
            ...r
          }));
          setData(mapped);
        }
      } catch (error) {
        console.error("Failed to fetch research:", error);
        toast.error("Failed to load research submissions");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const formatDate = (dateStr) => {
    if (!dateStr) return 'N/A';
    return dateStr.substring(0, 10);
  };

  const filteredData = data.filter(item => {
    // 1. Search Query
    const query = searchQuery.toLowerCase();
    const matchesSearch = (
      (item.fullName || "").toLowerCase().includes(query) ||
      (item.email || "").toLowerCase().includes(query) ||
      (item.contactNo || "").toLowerCase().includes(query) ||
      (item.domain || "").toLowerCase().includes(query) ||
      (item.researchTopic || "").toLowerCase().includes(query)
    );

    // 2. Period Filter (relative to dynamic current date)
    const itemDate = item.createdAt ? item.createdAt.substring(0, 10) : '';
    const today = new Date();
    const todayStr = today.toISOString().split('T')[0];

    let matchesPeriod = true;
    if (filterPeriod === 'Today') {
      matchesPeriod = itemDate === todayStr;
    } else if (filterPeriod === 'Week') {
      const date = new Date(itemDate);
      const diffTime = Math.abs(today - date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      matchesPeriod = diffDays <= 7;
    } else if (filterPeriod === 'Month') {
      matchesPeriod = itemDate.substring(0, 7) === todayStr.substring(0, 7);
    }

    // 3. Status Filter
    const matchesStatus = filterStatus === 'All' || item.contactStatus === filterStatus;

    return matchesSearch && matchesPeriod && matchesStatus;
  });

  // Sort by date descending (latest first)
  const sortedData = [...filteredData].sort((a, b) => {
    return new Date(b.createdAt) - new Date(a.createdAt);
  });

  const handleViewDetails = (sub) => {
    navigate(`/research/${sub._id}/researchDetails`);
  };

  return (
    <div className="space-y-6 pb-20">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Research Submissions</h1>
          <p className="text-muted-foreground italic mt-1">Review student research requests, outline submissions, and domain queries in real-time.</p>
        </div>
        
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name, topic..." 
              className="pl-9 h-11 bg-card rounded-xl text-sm font-bold shadow-sm border-border/50 focus:border-primary/50 transition-all"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <Select value={filterPeriod} onValueChange={setFilterPeriod}>
            <SelectTrigger className="w-[140px] h-11 bg-card rounded-xl font-bold text-sm shadow-sm border-border/50">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-border/50 bg-card/90 backdrop-blur-xl">
              <SelectItem value="All" className="font-bold cursor-pointer">All Time</SelectItem>
              <SelectItem value="Today" className="font-bold cursor-pointer">Today</SelectItem>
              <SelectItem value="Week" className="font-bold cursor-pointer">This Week</SelectItem>
              <SelectItem value="Month" className="font-bold cursor-pointer">This Month</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[160px] h-11 bg-card rounded-xl font-bold text-sm shadow-sm border-border/50">
              <SelectValue placeholder="Action Status" />
            </SelectTrigger>
            <SelectContent className="rounded-2xl border-border/50 bg-card/90 backdrop-blur-xl">
              <SelectItem value="All" className="font-bold cursor-pointer">All Statuses</SelectItem>
              <SelectItem value="not contacted" className="font-bold cursor-pointer">Not Contacted</SelectItem>
              <SelectItem value="contacted" className="font-bold cursor-pointer">Contacted</SelectItem>
              <SelectItem value="discarded" className="font-bold cursor-pointer">Discarded</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center min-h-[400px]">
          <div className="relative w-16 h-16">
            <div className="absolute inset-0 border-4 border-primary/20 rounded-full animate-pulse" />
            <div className="absolute inset-0 border-4 border-t-primary rounded-full animate-spin" />
          </div>
        </div>
      ) : sortedData.length === 0 ? (
        <div className="flex flex-col items-center justify-center min-h-[400px] bg-card/20 rounded-3xl border border-dashed border-border/50 text-center p-8">
          <FileText className="w-16 h-16 text-muted-foreground/30 mb-4" />
          <h3 className="text-xl font-black uppercase tracking-widest text-foreground">No Submissions Found</h3>
          <p className="text-sm text-muted-foreground max-w-md mx-auto mt-2">
            Try adjusting your filters or search query to find what you're looking for.
          </p>
          <Button 
            variant="outline" 
            className="mt-6 rounded-xl border-primary/20 hover:bg-primary/5 text-primary uppercase font-black tracking-widest text-[10px]"
            onClick={() => { setSearchQuery(''); setFilterPeriod('All'); setFilterStatus('All'); }}
          >
            Clear Filters
          </Button>
        </div>
      ) : (
        <>
          <div className="hidden md:block bg-card border border-border/50 rounded-3xl overflow-hidden shadow-2xl shadow-primary/5 relative">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-neon-cyan/5 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="overflow-x-auto relative z-10 w-full">
              <Table className="min-w-[1000px] w-full">
                <TableHeader className="bg-muted/20 border-b border-border/50">
                  <TableRow className="hover:bg-transparent">
                    <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Student Info</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Domain</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Research Topic</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Date</TableHead>
                    <TableHead className="font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Status</TableHead>
                    <TableHead className="text-right font-black text-[10px] uppercase tracking-widest text-muted-foreground py-5 px-6">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedData.map(item => (
                    <TableRow key={item._id} className="hover:bg-primary/5 border-border/30 group transition-colors">
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary/20 to-primary/5 flex items-center justify-center font-black text-primary text-sm shadow-inner">
                            {item.fullName?.charAt(0) || 'S'}
                          </div>
                          <div>
                            <p className="font-black text-foreground text-sm leading-tight">{item.fullName}</p>
                            <div className="flex items-center gap-1 mt-1 text-muted-foreground">
                              <Phone className="w-3 h-3 text-primary/70" />
                              <span className="text-xs font-bold">{item.contactNo || "N/A"}</span>
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 px-6">
                        <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-lg font-black text-[10px] uppercase tracking-widest truncate max-w-[150px]">
                          {item.domain}
                        </Badge>
                      </TableCell>
                      <TableCell className="py-4 px-6">
                        <p className="text-sm font-semibold text-foreground/80 max-w-[250px] truncate" title={item.researchTopic}>
                          {item.researchTopic}
                        </p>
                      </TableCell>
                      <TableCell className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                          <span className="text-xs font-bold text-foreground/80">{formatDate(item.createdAt)}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 px-6">
                        {item.contactStatus === 'contacted' ? (
                          <Badge className="bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-none font-black px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] rounded-lg">
                            Contacted
                          </Badge>
                        ) : item.contactStatus === 'discarded' ? (
                          <Badge className="bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400 border-none font-black px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] rounded-lg">
                            Discarded
                          </Badge>
                        ) : (
                          <Badge className="bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-none font-black px-2.5 py-1 text-[10px] uppercase tracking-[0.2em] rounded-lg shadow-[0_0_15px_rgba(245,158,11,0.2)]">
                            Pending
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="py-4 px-6 text-right">
                        <Button 
                          variant="outline" 
                          onClick={() => handleViewDetails(item)}
                          className="rounded-xl h-9 text-[10px] font-black uppercase tracking-[0.2em] border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                        >
                          View
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          <div className="grid grid-cols-2 md:hidden gap-3 w-full">
            {sortedData.map(item => (
              <div key={item._id} className="bg-card border border-border/50 rounded-2xl p-3 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-primary/30 transition-all">
                <div>
                  <div className="flex flex-col items-start gap-2 mb-2">
                    <span className="font-black text-foreground text-xs leading-tight break-words">{item.fullName}</span>
                    {item.contactStatus === 'contacted' ? (
                      <Badge className="bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400 border-none font-black px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit">
                        Contacted
                      </Badge>
                    ) : item.contactStatus === 'discarded' ? (
                      <Badge className="bg-slate-500/10 text-slate-600 dark:bg-slate-500/20 dark:text-slate-400 border-none font-black px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit">
                        Discarded
                      </Badge>
                    ) : (
                      <Badge className="bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400 border-none font-black px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0 w-fit">
                        Pending
                      </Badge>
                    )}
                  </div>

                  <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-md font-bold text-[8px] uppercase tracking-widest mb-2 block w-fit break-words max-w-full">
                    {item.domain}
                  </Badge>
                  
                  <p className="text-[10px] font-medium text-muted-foreground line-clamp-4 mb-2 leading-relaxed">
                    {item.researchTopic}
                  </p>
                </div>

                <div className="pt-2 border-t border-border/50 space-y-2 mt-auto">
                  <div className="flex flex-col gap-1">
                    <div className="flex items-center gap-1.5">
                      <Phone className="w-3 h-3 text-primary shrink-0" />
                      <span className="font-bold text-foreground/80 text-[10px] break-all">{item.contactNo || "N/A"}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Calendar className="w-3 h-3 text-primary shrink-0" />
                      <span className="font-bold text-foreground/80 text-[10px]">{formatDate(item.createdAt)}</span>
                    </div>
                  </div>

                  <Button 
                    variant="outline" 
                    onClick={() => handleViewDetails(item)}
                    className="w-full h-8 text-[9px] font-black uppercase tracking-[0.2em] border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-lg mt-1"
                  >
                    View
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Research;
