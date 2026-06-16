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
<<<<<<< HEAD
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import { researchData } from '../data/research';
import ResearchDetailDrawer from '../components/research/ResearchDetailDrawer';
=======
import adminApi from '../lib/adminApi';
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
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
<<<<<<< HEAD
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
=======
      try {
        setLoading(true);
        const response = await adminApi.get('/research');
        if (response.data && response.data.success) {
          setData(response.data.data);
        }
      } catch (err) {
        console.error("Failed to fetch research submissions from database", err);
>>>>>>> d7f9075ba3c7bda5ff43f376aecd8a7a1feec0a1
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
    <div className="research-page-container">
      <div className="research-header">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">Research Submissions</h1>
          <p className="text-muted-foreground mt-1">Review student research requests, outline submissions, and domain queries in real-time.</p>
        </div>
        
        <div className="research-filters">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search by name, topic..." 
              className="pl-9 h-11 bg-background rounded-xl text-slate-900 dark:text-slate-50"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>

          <Select value={filterPeriod} onValueChange={setFilterPeriod}>
            <SelectTrigger className="w-[140px] h-11 bg-background rounded-xl text-slate-900 dark:text-slate-50">
              <SelectValue placeholder="Period" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Time</SelectItem>
              <SelectItem value="Today">Today</SelectItem>
              <SelectItem value="Week">This Week</SelectItem>
              <SelectItem value="Month">This Month</SelectItem>
            </SelectContent>
          </Select>

          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[160px] h-11 bg-background rounded-xl text-slate-900 dark:text-slate-50">
              <SelectValue placeholder="Action Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Statuses</SelectItem>
              <SelectItem value="not contacted">Not Contacted</SelectItem>
              <SelectItem value="contacted">Contacted</SelectItem>
              <SelectItem value="discarded">Discarded</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {loading ? (
        <div className="flex flex-col items-center justify-center h-48 text-muted-foreground">
          <Loader2 className="w-8 h-8 animate-spin mb-2 text-primary" />
          <span>Loading submissions...</span>
        </div>
      ) : sortedData.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-48 border border-dashed border-border rounded-xl text-muted-foreground bg-muted/10">
          <FileText className="w-10 h-10 mb-3 opacity-20" />
          <span>No submissions found matching your filters.</span>
        </div>
      ) : (
        <>
          {/* 1. Desktop Table view - hidden on mobile screens */}
          <div className="hidden md:block research-table-card">
            <div className="overflow-x-auto w-full">
              <Table className="min-w-[900px]">
                <TableHeader className="bg-muted/50">
                  <TableRow className="hover:bg-transparent border-border">
                    <TableHead className="font-semibold text-slate-900 dark:text-slate-50 py-4 h-auto">Student Name</TableHead>
                    <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Topic & Title</TableHead>
                    <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Contact</TableHead>
                    <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Date of Request</TableHead>
                    <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Action Status</TableHead>
                    <TableHead className="text-right font-semibold text-slate-900 dark:text-slate-50">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sortedData.map(item => (
                    <TableRow key={item._id} className="hover:bg-muted/30 border-border group transition-colors">
                      <TableCell className="font-bold text-slate-900 dark:text-slate-50 py-4">
                        {item.fullName}
                      </TableCell>
                      <TableCell>
                        <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 max-w-[320px] truncate" title={item.researchTopic}>
                          {item.researchTopic}
                        </p>
                      </TableCell>
                      <TableCell className="text-slate-700 dark:text-slate-300 font-medium">{item.contactNo || "N/A"}</TableCell>
                      <TableCell className="text-slate-700 dark:text-slate-300 font-medium">{formatDate(item.createdAt)}</TableCell>
                      <TableCell>
                        {item.contactStatus === 'contacted' ? (
                          <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400 border-0 font-bold px-2 py-0.5 rounded-md">
                            Contacted
                          </Badge>
                        ) : item.contactStatus === 'discarded' ? (
                          <Badge className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-0 font-bold px-2 py-0.5 rounded-md">
                            Discarded
                          </Badge>
                        ) : (
                          <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400 border-0 font-bold px-2 py-0.5 rounded-md">
                            Not Contacted
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button 
                          variant="outline" 
                          onClick={() => handleViewDetails(item)}
                          className="rounded-lg h-9 text-xs font-bold border-input bg-background hover:bg-primary hover:text-primary-foreground text-primary transition-all duration-200"
                        >
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>

          {/* 2. Mobile Card List view - visible only on mobile screens (Compact & Full-Width Expanded Layout) */}
          <div className="block md:hidden space-y-4 w-full">
            {sortedData.map(item => (
              <div key={item._id} className="bg-card border border-border rounded-2xl p-5 shadow-sm space-y-3">
                <div className="flex justify-between items-center gap-2 border-b border-border pb-2">
                  <span className="font-extrabold text-slate-900 dark:text-slate-50 text-base">{item.fullName}</span>
                  {item.contactStatus === 'contacted' ? (
                    <Badge className="bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400 border-0 font-bold px-2 py-0.5 text-[10px] rounded-md">
                      Contacted
                    </Badge>
                  ) : item.contactStatus === 'discarded' ? (
                    <Badge className="bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300 border-0 font-bold px-2 py-0.5 text-[10px] rounded-md">
                      Discarded
                    </Badge>
                  ) : (
                    <Badge className="bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400 border-0 font-bold px-2 py-0.5 text-[10px] rounded-md">
                      Not Contacted
                    </Badge>
                  )}
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-muted-foreground block">Proposed Topic / Title</span>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 leading-relaxed">
                    {item.researchTopic}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-border/50">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-primary shrink-0" />
                    <div className="min-w-0">
                      <span className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground block">Contact</span>
                      <span className="font-medium text-slate-700 dark:text-slate-300 text-xs truncate block">{item.contactNo || "N/A"}</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-primary shrink-0" />
                    <div>
                      <span className="text-[8px] font-bold uppercase tracking-wider text-muted-foreground block">Request Date</span>
                      <span className="font-medium text-slate-700 dark:text-slate-300 text-xs block">{formatDate(item.createdAt)}</span>
                    </div>
                  </div>
                </div>

                <Button 
                  variant="outline" 
                  onClick={() => handleViewDetails(item)}
                  className="w-full h-10 text-xs font-bold border-input bg-background hover:bg-primary hover:text-primary-foreground text-primary transition-all duration-200 rounded-xl mt-1"
                >
                  View Details
                </Button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Research;
