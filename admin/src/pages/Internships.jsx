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
import InternshipForm from '@/components/internships/InternshipForm';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import adminApi from '@/lib/adminApi';
import StatusBadge from '@/components/shared/StatusBadge';
import './Internships.css';

const Internships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'All', type: 'All', search: '' });

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedInternship, setSelectedInternship] = useState(null);

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    const fetchInitialData = async () => {
      setLoading(true);
      try {
        const response = await adminApi.get('/internships');
        if (response.data.success) {
          const mapped = response.data.data.map(i => ({
            id: i._id,
            role: i.role || i.title,
            company: i.company || "11-Planet",
            type: i.type || "Online",
            domain: i.domain || i.category || "Research",
            poster: i.posterUrl || i.thumbnail || i.poster,
            mentor: i.mentor || { name: "N/A" },
            postedAt: i.createdAt,
            status: i.status === 'open' || i.status === 'Active' ? 'Active' : 'Closed',
            ...i
          }));
          setInternships(mapped);
        }
      } catch (error) {
        console.error("Failed to fetch internships:", error);
        toast.error("Failed to load internships");
      } finally {
        setLoading(false);
      }
    };
    fetchInitialData();
  }, []);

  const getFilteredData = () => {
    let data = [...internships];
    if (filters.status !== 'All') {
      data = data.filter(item => item.status === filters.status);
    }
    if (filters.type !== 'All') {
      data = data.filter(item => item.type === filters.type);
    }
    if (filters.search) {
      const query = filters.search.toLowerCase();
      data = data.filter(item =>
        item.role?.toLowerCase().includes(query) ||
        item.company?.toLowerCase().includes(query) ||
        item.domain?.toLowerCase().includes(query)
      );
    }
    return data;
  };

  const columns = [
    {
      key: 'posterUrl',
      label: 'Poster',
      render: (row) => (
        <img
          src={row.posterUrl || row.poster || "https://via.placeholder.com/150"}
          alt={row.role}
          className="w-10 h-10 rounded-lg object-cover bg-muted border border-border"
        />
      )
    },
    {
      key: 'role',
      label: 'Role & Company',
      sortable: true,
      render: (row) => (
        <div>
          <span className="font-semibold text-slate-900 dark:text-slate-50 wrap-break-word">{row.role}</span>
          <br />
          <span className="text-xs text-muted-foreground">{row.company}</span>
        </div>
      )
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
        const rType = typeof row.type === 'string' ? row.type.charAt(0).toUpperCase() + row.type.slice(1).toLowerCase() : row.type;
        return <Badge variant="outline" className={cn("rounded-full", typeClasses[rType] || "bg-muted text-muted-foreground")}>{rType}</Badge>;
      }
    },
    { key: 'domain', label: 'Domain', sortable: true },
    {
      key: 'mentor',
      label: 'Mentor',
      render: (row) => (
        <span className="text-sm font-medium text-slate-900 dark:text-slate-50">{row.mentor?.name || 'N/A'}</span>
      )
    },
    {
      key: 'postedAt',
      label: 'Posted Date',
      sortable: true,
      render: (row) => <span>{row.postedAt ? new Date(row.postedAt).toLocaleDateString() : 'N/A'}</span>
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
            className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all text-slate-900 dark:text-slate-50"
            onClick={() => {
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
      setLoading(true);
      const response = await adminApi.delete(`/internships/${deletingId}`);
      if (response.data.success) {
        setInternships(internships.filter(i => i.id !== deletingId));
        toast.success('Internship deleted successfully');
      }
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error('Failed to delete internship');
    } finally {
      setDeleteModalOpen(false);
      setDeletingId(null);
      setLoading(false);
    }
  };

  const handleFormSuccess = (newData) => {
    const mapped = {
      id: newData._id,
      role: newData.role || newData.title,
      company: newData.company || "11-Planet",
      type: newData.type || "Online",
      domain: newData.domain || newData.category || "Research",
      poster: newData.posterUrl || newData.thumbnail || newData.poster,
      mentor: newData.mentor || { name: "N/A" },
      postedAt: newData.createdAt,
      status: newData.status === 'open' || newData.status === 'Active' ? 'Active' : 'Closed',
      ...newData
    };
    if (selectedInternship) {
      setInternships(internships.map(i => i._id === newData._id ? mapped : i));
    } else {
      setInternships([mapped, ...internships]);
    }
  };

  return (
    <div className="space-y-6 internships-page">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50">Manage Internships</h1>
          <p className="text-muted-foreground italic mt-1">Create, edit, and keep track of all internship postings.</p>
        </div>

        <Button
          className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/20 h-11 px-6 rounded-xl font-medium transition-all"
          onClick={() => {
            setSelectedInternship(null); // create mode
            setDrawerOpen(true);
          }}
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Internship
        </Button>
      </div>

      <div className="bg-card p-4 rounded-2xl border border-border flex items-center gap-4">
        <div className="flex flex-col sm:flex-row items-center gap-3 w-full">
          <span className="text-sm font-semibold text-muted-foreground hidden sm:block whitespace-nowrap">Filters:</span>

          <Select
            value={filters.status}
            onValueChange={(val) => setFilters({ ...filters, status: val })}
          >
            <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50">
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
            <SelectTrigger className="w-full sm:w-40 h-10 rounded-xl bg-background border-border text-slate-900 dark:text-slate-50">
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
        <div className="hidden md:block">
          <DataTable
            columns={columns}
            data={getFilteredData()}
            loading={loading}
            onSearch={(val) => setFilters({ ...filters, search: val })}
          />
        </div>

        {/* Mobile Card Grid View */}
        <div className="grid grid-cols-2 md:hidden gap-3 w-full p-4">
          {getFilteredData().map(row => (
            <div key={row._id} className="bg-background border border-border/50 rounded-xl p-3 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
              <div className="flex flex-col gap-2 mb-3">
                <img 
                  src={row.posterUrl || "https://via.placeholder.com/150"} 
                  alt={row.role} 
                  className="w-full h-24 rounded-lg object-cover bg-muted border border-border" 
                />
                <div>
                  <p className="font-black text-xs text-foreground leading-tight line-clamp-2">{row.role}</p>
                  <p className="text-[9px] font-bold text-muted-foreground truncate uppercase">{row.company}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-1.5 mb-3">
                <Badge variant="outline" className="text-[8px] font-bold px-1.5 py-0 rounded-md truncate max-w-full">{row.domain}</Badge>
                <Badge variant="outline" className="text-[8px] font-bold px-1.5 py-0 rounded-md">{row.type}</Badge>
                <StatusBadge status={row.status || 'Active'} variant="mobile" />
              </div>
              <div className="flex gap-2 mt-auto pt-2 border-t border-border/50">
                <Button 
                  variant="outline" 
                  className="flex-1 h-7 text-[9px] font-black uppercase border-primary/20 text-primary hover:bg-primary/5 rounded-lg" 
                  onClick={() => { setSelectedInternship(row); setDrawerOpen(true); }}
                >
                  <Edit className="w-3 h-3 mr-1" /> Edit
                </Button>
                <Button 
                  variant="outline" 
                  className="w-7 h-7 p-0 border-rose-500/20 text-rose-500 hover:bg-rose-500/10 rounded-lg shrink-0" 
                  onClick={() => { setDeletingId(row._id); setDeleteModalOpen(true); }}
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <InternshipForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        internship={selectedInternship}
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
