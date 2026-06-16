import React, { useState, useEffect } from 'react';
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
import { Loader2, Search, FileText } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { researchData } from '../data/research';
import ResearchDetailDrawer from '../components/research/ResearchDetailDrawer';
import '../styles/pages/Research.css';

const Research = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPeriod, setFilterPeriod] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      // Simulate API load
      await new Promise(r => setTimeout(r, 600));
      setData(researchData);
      setLoading(false);
    };
    fetchData();
  }, []);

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

    // 2. Period Filter (relative to current date June 15, 2026)
    let matchesPeriod = true;
    if (filterPeriod === 'Today') {
      matchesPeriod = item.submittedDate === '2026-06-15';
    } else if (filterPeriod === 'Week') {
      const date = new Date(item.submittedDate);
      const today = new Date('2026-06-15');
      const diffTime = Math.abs(today - date);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      matchesPeriod = diffDays <= 7;
    } else if (filterPeriod === 'Month') {
      matchesPeriod = item.submittedDate.startsWith('2026-06');
    }

    // 3. Status Filter
    const matchesStatus = filterStatus === 'All' || item.contactStatus === filterStatus;

    return matchesSearch && matchesPeriod && matchesStatus;
  });

  // Sort by date descending (latest first)
  const sortedData = [...filteredData].sort((a, b) => {
    return new Date(b.submittedDate) - new Date(a.submittedDate);
  });

  const handleViewDetails = (sub) => {
    setSelectedSubmission(sub);
    setDrawerOpen(true);
  };

  const handleUpdateStatus = (id, newStatus) => {
    setData(prev => prev.map(item => item.id === id ? { ...item, contactStatus: newStatus } : item));
    // Synchronize selected submission details open in drawer
    setSelectedSubmission(prev => prev && prev.id === id ? { ...prev, contactStatus: newStatus } : prev);
  };

  return (
    <div className="research-page-container">
      <div className="research-header">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">Research Submissions</h1>
          <p className="text-muted-foreground mt-1">Review student research requests, outline submissions, and domain queries.</p>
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

      <div className="research-table-card">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50 py-4 h-auto">Student Name</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Domain</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Email ID</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Contact</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Topic & Title</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Date of Request</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Action Status</TableHead>
              <TableHead className="text-right font-semibold text-slate-900 dark:text-slate-50">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={8} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <Loader2 className="w-8 h-8 animate-spin mb-2 text-primary" />
                    <span>Loading submissions...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : sortedData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <FileText className="w-10 h-10 mb-3 opacity-20" />
                    <span>No submissions found matching your filters.</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              sortedData.map(item => (
                <TableRow key={item.id} className="hover:bg-muted/30 border-border group transition-colors">
                  <TableCell className="font-bold text-slate-900 dark:text-slate-50 py-4">
                    {item.fullName}
                  </TableCell>
                  <TableCell>
                    <Badge variant="secondary" className="px-2 py-0.5 text-xs font-semibold bg-primary/10 text-primary border-0 hover:bg-primary/15 rounded-md">
                      {item.domain}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300 font-medium">{item.email}</TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300">{item.contactNo}</TableCell>
                  <TableCell>
                    <p className="text-sm font-semibold text-slate-900 dark:text-slate-50 max-w-[200px] truncate" title={item.researchTopic}>
                      {item.researchTopic}
                    </p>
                  </TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300 font-medium">{item.submittedDate}</TableCell>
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
              ))
            )}
          </TableBody>
        </Table>
      </div>

      <ResearchDetailDrawer 
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        submission={selectedSubmission}
        onUpdateStatus={handleUpdateStatus}
      />
    </div>
  );
};

export default Research;
