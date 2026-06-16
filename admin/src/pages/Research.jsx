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
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import { researchData } from '../data/research';
import ResearchDetailDrawer from '../components/research/ResearchDetailDrawer';
import '../styles/pages/Research.css';

const TYPE_OPTIONS = ["All", "Research Paper", "Journal", "DP Report", "Final Report", "Publication"];
const STATUS_OPTIONS = ["All", "Draft", "Under Review", "Approved", "Rejected", "Published"];

const StatusBadge = ({ status }) => {
  let colorClass = "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300";
  if (status === 'Approved' || status === 'Published') colorClass = "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/20 dark:text-emerald-400";
  else if (status === 'Under Review') colorClass = "bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-400";
  else if (status === 'Rejected') colorClass = "bg-rose-100 text-rose-800 dark:bg-rose-500/20 dark:text-rose-400";
  
  return <Badge variant="outline" className={`border-0 font-semibold ${colorClass}`}>{status}</Badge>;
};

const Research = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  
  const [selectedSubmission, setSelectedSubmission] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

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

  const filteredData = data.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.studentName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === 'All' || item.documentType === filterType;
    const matchesStatus = filterStatus === 'All' || item.status === filterStatus;
    
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleReview = (sub) => {
    setSelectedSubmission(sub);
    setDrawerOpen(true);
  };

  const handleDrawerSuccess = (updatedSub) => {
    setData(prev => prev.map(item => item.id === updatedSub.id ? updatedSub : item));
  };

  return (
    <div className="research-page-container">
      <div className="research-header">
        <div>
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-slate-50">Research Submissions</h1>
          <p className="text-muted-foreground mt-1">Review student papers, manage publication status, and provide feedback.</p>
        </div>
        
        <div className="research-filters">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input 
              placeholder="Search title or student..." 
              className="pl-9 h-11 bg-background rounded-xl text-slate-900 dark:text-slate-50"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
          </div>
          <Select value={filterType} onValueChange={setFilterType}>
            <SelectTrigger className="w-[160px] h-11 bg-background rounded-xl text-slate-900 dark:text-slate-50">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              {TYPE_OPTIONS.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-[150px] h-11 bg-background rounded-xl text-slate-900 dark:text-slate-50">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              {STATUS_OPTIONS.map(opt => <SelectItem key={opt} value={opt}>{opt}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="research-table-card">
        <Table>
          <TableHeader className="bg-muted/50">
            <TableRow className="hover:bg-transparent border-border">
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50 py-4 h-auto">Student</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Title</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Date</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Guide</TableHead>
              <TableHead className="font-semibold text-slate-900 dark:text-slate-50">Status</TableHead>
              <TableHead className="text-right font-semibold text-slate-900 dark:text-slate-50">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <Loader2 className="w-8 h-8 animate-spin mb-2 text-primary" />
                    <span>Loading submissions...</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : filteredData.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="h-48 text-center">
                  <div className="flex flex-col items-center justify-center text-muted-foreground">
                    <FileText className="w-10 h-10 mb-3 opacity-20" />
                    <span>No submissions found matching your filters.</span>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              filteredData.map(item => (
                <TableRow key={item.id} className="hover:bg-muted/30 border-border group transition-colors">
                  <TableCell>
                    <div>
                      <p className="font-bold text-slate-900 dark:text-slate-50">{item.studentName}</p>
                      <Badge variant="secondary" className="px-1.5 py-0 text-[10px] uppercase font-bold mt-1 bg-primary/10 text-primary hover:bg-primary/15">{item.documentType}</Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <p className="text-sm font-medium text-slate-900 dark:text-slate-50 max-w-[250px] truncate" title={item.title}>
                      {item.title}
                    </p>
                  </TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300">{item.submittedDate}</TableCell>
                  <TableCell className="text-slate-700 dark:text-slate-300">{item.guideName}</TableCell>
                  <TableCell>
                    <StatusBadge status={item.status} />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      variant="outline" 
                      onClick={() => handleReview(item)}
                      className="rounded-lg h-9 text-xs font-semibold border-input bg-background hover:bg-muted text-slate-900 dark:text-slate-50"
                    >
                      Review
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
        onSuccess={handleDrawerSuccess}
      />
    </div>
  );
};

export default Research;
