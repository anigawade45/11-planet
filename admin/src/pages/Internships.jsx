import React, { useState, useEffect } from 'react';
import DataTable from '@/components/shared/DataTable';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Plus, Edit, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import adminApi from '@/lib/adminApi';
import InternshipForm from '@/components/internships/InternshipForm';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import './Internships.css';

const StatusBadge = ({ status }) => {
  return (
    <Badge
      className={cn(
        "rounded-full border-none px-3 tracking-wide",
        status === 'Active'
          ? "bg-emerald-500/10 text-emerald-600"
          : "bg-rose-500/10 text-rose-600"
      )}
    >
      {status}
    </Badge>
  );
};

const Internships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'All', type: 'All', search: '' });

  // Drawer & Modal States
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [drawerMode, setDrawerMode] = useState('create');
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Mock data fetching
  const fetchInternships = async () => {
    setLoading(true);
    try {
      // simulate API: adminApi.get('/api/internships');
      await new Promise(r => setTimeout(r, 1000));
      let data = [
        { _id: '1', title: 'Frontend Developer Intern', type: 'Online', domain: 'Web Development', duration: '3 Months', status: 'Active', createdAt: '2026-03-20', description: 'Work on React and Tailwind.' },
        { _id: '2', title: 'UI/UX Design Intern', type: 'Hybrid', domain: 'Design', duration: '6 Months', status: 'Active', createdAt: '2026-03-18', description: 'Figma and wireframes.' },
        { _id: '3', title: 'Backend Engineer', type: 'Offline', domain: 'Software Engineering', duration: '2 Months', status: 'Closed', createdAt: '2026-03-15', description: 'Node.js APIs.' },
        { _id: '4', title: 'Data Science Intern', type: 'Online', domain: 'Data Science', duration: '3 Months', status: 'Active', createdAt: '2026-03-12', description: 'Python and Pandas.' },
      ];

      // Client-side filtering
      if (filters.status !== 'All') {
        data = data.filter(item => item.status === filters.status);
      }
      if (filters.type !== 'All') {
        data = data.filter(item => item.type === filters.type);
      }
      if (filters.search) {
        const query = filters.search.toLowerCase();
        data = data.filter(item =>
          item.title?.toLowerCase().includes(query) ||
          item.domain?.toLowerCase().includes(query)
        );
      }

      setInternships(data);
    } catch (error) {
      console.error("Failed to fetch internships", error);
      toast.error("Failed to load internships");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInternships();
  }, [filters.status, filters.type]); // re-fetch on status/type change or handle via search callback

  const handleSearch = (val) => {
    setFilters(prev => ({ ...prev, search: val }));
    // Assuming DataTable triggers this, let's just trigger a re-filter natively or re-fetch.
    // If we rely on client-side state for search, we should implement a derived state or useEffect.
    // Since fetch internally filters, let's call fetchInternships passing the search:
  };

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchInternships();
    }, 300);
    return () => clearTimeout(delayDebounceFn);
  }, [filters.search]);

  const columns = [
    {
      key: 'title',
      label: 'Title',
      sortable: true,
      render: (row) => <span className="font-semibold">{row.title}</span>
    },
    {
      key: 'type',
      label: 'Type',
      render: (row) => {
        const typeClasses = {
          Online: "bg-blue-500/10 text-blue-600 border-none",
          Offline: "bg-violet-500/10 text-violet-600 border-none",
          Hybrid: "bg-amber-500/10 text-amber-600 border-none"
        };
        return <Badge variant="outline" className={cn("rounded-full", typeClasses[row.type] || "bg-muted text-muted-foreground")}>{row.type}</Badge>;
      }
    },
    { key: 'domain', label: 'Domain', sortable: true },
    { key: 'duration', label: 'Duration' },
    {
      key: 'createdAt',
      label: 'Posted Date',
      sortable: true,
      render: (row) => <span>{row.createdAt ? new Date(row.createdAt).toLocaleDateString() : 'N/A'}</span>
    },
    {
      key: 'status',
      label: 'Status',
      render: (row) => <StatusBadge status={row.status || 'Active'} />
    },
    {
      key: 'actions',
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all"
            onClick={() => {
              setDrawerMode('edit');
              setSelectedInternship(row);
              setDrawerOpen(true);
            }}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 transition-all text-muted-foreground"
            onClick={() => {
              setDeletingId(row._id);
              setDeleteModalOpen(true);
            }}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )
    },
  ];

  const handleDelete = async () => {
    try {
      // await adminApi.delete(`/api/internships/${deletingId}`);
      await new Promise(r => setTimeout(r, 800)); // Simulate API delay
      toast.success('Internship deleted successfully');
      setInternships(internships.filter(i => i._id !== deletingId));
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to delete internship');
    } finally {
      setDeleteModalOpen(false);
      setDeletingId(null);
    }
  };

  const handleFormSuccess = (newData, mode) => {
    if (mode === 'create') {
      fetchInternships(); // Refresh list to get accurate sorting and fields
    } else {
      setInternships(internships.map(i => i._id === newData._id ? newData : i));
    }
  };

  return (
    <div className="space-y-6 internships-page">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Internships</h1>
          <p className="text-muted-foreground italic mt-1">Create, edit, and keep track of all internship postings.</p>
        </div>

        <Button
          className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/20 h-11 px-6 rounded-xl font-medium transition-all"
          onClick={() => {
            setDrawerMode('create');
            setSelectedInternship(null);
            setDrawerOpen(true);
          }}
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Internship
        </Button>
      </div>

      <div className="bg-card p-4 rounded-2xl border border-border flex items-center gap-4">
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <span className="text-sm font-semibold text-muted-foreground hidden sm:block whitespace-nowrap">Filters:</span>

          <Select
            value={filters.status}
            onValueChange={(val) => setFilters({ ...filters, status: val })}
          >
            <SelectTrigger className="w-full sm:w-[160px] h-10 rounded-xl bg-background border-border">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Status</SelectItem>
              <SelectItem value="Active">Active</SelectItem>
              <SelectItem value="Closed">Closed</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.type}
            onValueChange={(val) => setFilters({ ...filters, type: val })}
          >
            <SelectTrigger className="w-full sm:w-[160px] h-10 rounded-xl bg-background border-border">
              <SelectValue placeholder="Type" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Types</SelectItem>
              <SelectItem value="Online">Online</SelectItem>
              <SelectItem value="Offline">Offline</SelectItem>
              <SelectItem value="Hybrid">Hybrid</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-card rounded-2xl border border-border overflow-hidden">
        <DataTable
          columns={columns}
          data={internships}
          loading={loading}
          onSearch={(val) => handleSearch(val)}
        />
      </div>

      <InternshipForm
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        mode={drawerMode}
        initialData={selectedInternship}
        onSuccess={handleFormSuccess}
      />

      <ConfirmDialog
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        title="Delete Internship?"
        description="This action cannot be undone. This will permanently remove the internship posting."
        onConfirm={handleDelete}
        confirmText="Delete"
        cancelText="Cancel"
        variant="destructive"
      />
    </div>
  );
};

export default Internships;
