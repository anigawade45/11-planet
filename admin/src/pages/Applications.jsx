import React, { useState, useEffect } from 'react';
import DataTable from '@/components/shared/DataTable';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Sheet, 
  SheetContent, 
  SheetHeader, 
  SheetTitle,
  SheetDescription,
  SheetFooter
} from '@/components/ui/sheet';
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from '@/components/ui/select';
import adminApi from '@/lib/adminApi';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  CheckCircle2, 
  XCircle, 
  Clock,
  User,
  Mail,
  Phone
} from 'lucide-react';
import { toast } from 'sonner';

const Applications = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApp, setSelectedApp] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const fetchApplications = async () => {
      setLoading(true);
      try {
        const response = await adminApi.get('/admin/applications');
        if (response.data.success) {
          const mapped = response.data.applications.map(app => ({
            id: app._id,
            name: app.fullName,
            title: app.internshipId?.title || 'Unknown Internship',
            date: new Date(app.createdAt).toLocaleDateString(),
            status: app.status,
            email: app.email,
            phone: app.phone,
            motivationLetter: app.motivationLetter,
            resumeUrl: app.resumeUrl
          }));
          setApplications(mapped);
        }
      } catch (error) {
        console.error("Failed to fetch applications:", error);
        toast.error("Failed to load applications");
      } finally {
        setLoading(false);
      }
    };
    fetchApplications();
  }, [statusFilter]);

  const columns = [
    { 
      key: 'name', 
      label: 'Applicant', 
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-[10px] text-primary">
            {row.name ? row.name.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'U'}
          </div>
          <span className="text-sm font-bold">{row.name}</span>
        </div>
      )
    },
    { key: 'title', label: 'Internship Title', sortable: true },
    { key: 'date', label: 'Applied Date', sortable: true },
    { 
      key: 'resume', 
      label: 'Resume',
      render: (row) => (
        <Button 
          variant="ghost" 
          size="sm" 
          className="h-8 gap-2 text-primary hover:bg-primary/10 rounded-lg"
          onClick={() => window.open(row.resumeUrl, '_blank')}
        >
          <Download className="w-3.5 h-3.5" /> View
        </Button>
      )
    },
    { 
      key: 'status', 
      label: 'Status',
      render: (row) => (
        <Badge className={cn(
          "rounded-full border-none", 
          row.status === 'Approved' ? "bg-emerald-500/10 text-emerald-600" : 
          row.status === 'Rejected' ? "bg-rose-500/10 text-rose-600" : 
          "bg-amber-500/10 text-amber-600"
        )}>
          {row.status}
        </Badge>
      )
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <Button variant="outline" size="sm" className="h-8 rounded-lg" onClick={() => handleView(row)}>
          Review
        </Button>
      )
    },
  ];

  const handleView = (app) => {
    setSelectedApp(app);
    setIsDrawerOpen(true);
  };

  const updateStatus = async (id, newStatus) => {
    try {
      const response = await adminApi.patch(`/admin/applications/${id}`, { status: newStatus });
      if (response.data.success) {
        setApplications(applications.map(app => app.id === id ? { ...app, status: newStatus } : app));
        toast.success(`Application marked as ${newStatus}`);
        setIsDrawerOpen(false);
      }
    } catch (error) {
      console.error("Failed to update status:", error);
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Applications Review</h1>
          <p className="text-muted-foreground italic">Review and manage internship applications.</p>
        </div>
        <Select value={statusFilter} onValueChange={setStatusFilter}>
          <SelectTrigger className="w-40 h-11 rounded-xl bg-card">
            <SelectValue placeholder="Filter Status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="All">All Status</SelectItem>
            <SelectItem value="Pending">Pending</SelectItem>
            <SelectItem value="Approved">Approved</SelectItem>
            <SelectItem value="Rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <DataTable 
        columns={columns} 
        data={statusFilter === 'All' ? applications : applications.filter(a => a.status === statusFilter)} 
        loading={loading}
      />

      {/* Application Detail Drawer */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent className="sm:max-w-xl border-l border-border bg-background/95 backdrop-blur-xl">
          <SheetHeader className="mb-8">
            <Badge variant="outline" className="w-fit mb-2 rounded-full border-primary/30 text-primary">Application Details</Badge>
            <SheetTitle className="text-2xl font-bold">{selectedApp?.name}</SheetTitle>
            <SheetDescription className="text-sm font-medium">Applied for <span className="text-foreground font-bold">{selectedApp?.title}</span></SheetDescription>
          </SheetHeader>

          <div className="space-y-8 py-4">
            {/* Contact Info */}
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-muted/30 border border-border/50">
                <Mail className="w-5 h-5 text-primary" />
                <div className="overflow-hidden">
                  <p className="text-[10px] uppercase font-black text-muted-foreground">Email</p>
                  <p className="text-sm font-bold truncate">{selectedApp?.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 rounded-2xl bg-muted/30 border border-border/50">
                <Phone className="w-5 h-5 text-primary" />
                <div>
                  <p className="text-[10px] uppercase font-black text-muted-foreground">Phone</p>
                  <p className="text-sm font-bold">{selectedApp?.phone}</p>
                </div>
              </div>
            </div>

            {/* Motivation Letter Placeholder */}
            <div className="space-y-3">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Motivation Letter</h4>
              <div className="p-5 rounded-2xl bg-muted/20 border border-border/50 text-sm leading-relaxed italic text-gray-600 dark:text-gray-400">
                "I am deeply interested in this internship because I want to apply my skills in modern web technologies to solve real-world problems. I find 11-Planet's mission inspiring and would love to contribute..."
              </div>
            </div>

            {/* Resume Preview Placeholder */}
            <div className="space-y-3">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Resume Preview</h4>
              <div className="h-40 rounded-2xl border-2 border-dashed border-border flex flex-col items-center justify-center gap-2 group cursor-pointer hover:border-primary/50 transition-colors">
                <FileText className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors" />
                <span className="text-xs font-bold text-muted-foreground">Preview Resume.pdf</span>
                <Button variant="link" className="text-xs h-auto p-0 gap-1"><ExternalLink className="w-3 h-3" /> View Fullscreen</Button>
              </div>
            </div>

            {/* Review Actions */}
            <div className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Decision</h4>
              <div className="flex items-center gap-3">
                <Button 
                  className="flex-1 h-14 rounded-2xl bg-emerald-500 hover:bg-emerald-600 shadow-lg shadow-emerald-500/20 gap-2 font-bold"
                  onClick={() => updateStatus(selectedApp.id, 'Approved')}
                >
                  <CheckCircle2 className="w-5 h-5" /> Approve
                </Button>
                <Button 
                  className="flex-1 h-14 rounded-2xl bg-rose-500 hover:bg-rose-600 shadow-lg shadow-rose-500/20 gap-2 font-bold"
                  onClick={() => updateStatus(selectedApp.id, 'Rejected')}
                >
                  <XCircle className="w-5 h-5" /> Reject
                </Button>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-black text-muted-foreground ml-1">Admin Notes (Optional)</label>
                <textarea 
                  className="w-full min-h-[100px] p-4 rounded-2xl bg-muted/30 border border-border focus:ring-2 focus:ring-primary/20 outline-none transition-all text-sm"
                  placeholder="Add a reason for the decision or notes for the team..."
                />
              </div>
            </div>
          </div>

          <SheetFooter className="mt-8">
            <Button variant="ghost" className="w-full h-12 rounded-xl" onClick={() => setIsDrawerOpen(false)}>Cancel Review</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default Applications;
