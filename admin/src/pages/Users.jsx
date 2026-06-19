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
import { Eye, ShieldAlert, UserCheck, Trash2, Mail, Calendar, Briefcase } from 'lucide-react';
import { toast } from 'sonner';

const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filters, setFilters] = useState({ search: '', profession: 'All', page: 1 });

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await adminApi.get('/admin/users');
        if (response.data.success) {
          // Map backend fields to frontend expectations if necessary
          const mappedUsers = response.data.users.map(u => ({
            id: u._id,
            name: u.username || 'N/A',
            email: u.email || 'N/A',
            profession: u.profession || 'Other',
            degree: u.degreeLevel || '',
            joined: new Date(u.createdAt).toLocaleDateString(),
            status: u.status || 'Active'
          }));
          setUsers(mappedUsers);
        }
      } catch (error) {
        console.error("Failed to fetch users:", error);
        toast.error("Failed to load users");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [filters]);

  const columns = [
    { 
      key: 'name', 
      label: 'User', 
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-[10px] text-primary">
            {row.name ? row.name.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'U'}
          </div>
          <div>
            <p className="text-sm font-bold">{row.name}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-black">{row.email}</p>
          </div>
        </div>
      )
    },
    { key: 'profession', label: 'Profession', render: (row) => <Badge variant="outline" className="rounded-full">{row.profession}</Badge> },
    { key: 'degree', label: 'Degree' },
    { key: 'joined', label: 'Joined Date', sortable: true },
    { 
      key: 'status', 
      label: 'Status',
      render: (row) => (
        <Badge className={cn("rounded-full", row.status === 'Active' ? "bg-emerald-500/10 text-emerald-600 border-none" : "bg-rose-500/10 text-rose-600 border-none")}>
          {row.status}
        </Badge>
      )
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-primary/10 hover:text-primary transition-all" onClick={() => handleView(row)}>
            <Eye className="w-4 h-4" />
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8 rounded-lg hover:bg-rose-500/10 hover:text-rose-500 transition-all text-muted-foreground">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      )
    },
  ];

  const handleView = (user) => {
    setSelectedUser(user);
    setIsDrawerOpen(true);
  };

  const handleStatusChange = (status) => {
    toast.success(`User ${selectedUser.name} is now ${status}`);
    setUsers(users.map(u => u.id === selectedUser.id ? { ...u, status } : u));
    setIsDrawerOpen(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground italic">Monitor and moderate registered users.</p>
        </div>
        <div className="flex items-center gap-3">
          <Select 
            value={filters.profession} 
            onValueChange={(val) => setFilters({ ...filters, profession: val })}
          >
            <SelectTrigger className="w-[180px] h-11 rounded-xl bg-card">
              <SelectValue placeholder="Profession" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">All Professions</SelectItem>
              <SelectItem value="Student">Student</SelectItem>
              <SelectItem value="Researcher">Researcher</SelectItem>
              <SelectItem value="Faculty">Faculty</SelectItem>
              <SelectItem value="Professional">Professional</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <DataTable 
        columns={columns} 
        data={users} 
        loading={loading}
        onSearch={(val) => setFilters({ ...filters, search: val })}
        className="hidden md:block"
      />

      {/* Mobile Card Grid View */}
      <div className="grid grid-cols-2 md:hidden gap-3 w-full">
        {users.map(user => (
          <div key={user.id} className="bg-card border border-border/50 rounded-2xl p-4 shadow-sm flex flex-col justify-between hover:shadow-xl hover:border-primary/30 transition-all">
            <div>
              <div className="flex flex-col gap-2 mb-3">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-[10px] text-primary shrink-0 mb-1">
                  {user.name ? user.name.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'U'}
                </div>
                <div className="min-w-0 w-full">
                  <p className="font-black text-foreground text-xs leading-tight break-words">{user.name}</p>
                  <p className="text-[8px] text-muted-foreground uppercase font-black break-all leading-tight mt-0.5">{user.email}</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 mb-4">
                <Badge variant="outline" className="bg-primary/5 text-primary border-primary/20 rounded-md font-bold text-[8px] uppercase tracking-widest break-words max-w-full">
                  {user.profession}
                </Badge>
                {user.status === 'Active' ? (
                  <Badge className="bg-emerald-500/10 text-emerald-600 border-none font-black px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0">
                    Active
                  </Badge>
                ) : (
                  <Badge className="bg-rose-500/10 text-rose-600 border-none font-black px-1.5 py-0.5 text-[8px] uppercase tracking-widest rounded-md shrink-0">
                    {user.status}
                  </Badge>
                )}
              </div>
            </div>

            <div className="pt-3 border-t border-border/50">
              <Button 
                variant="outline" 
                onClick={() => handleView(user)}
                className="w-full h-8 text-[9px] font-black uppercase tracking-[0.2em] border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-200 rounded-lg"
              >
                Manage
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* User Detail Drawer */}
      <Sheet open={isDrawerOpen} onOpenChange={setIsDrawerOpen}>
        <SheetContent className="sm:max-w-md border-l border-border bg-background/95 backdrop-blur-xl">
          <SheetHeader className="space-y-4 mb-8">
            <div className="w-20 h-20 rounded-3xl bg-linear-to-br from-primary to-bs flex items-center justify-center mx-auto shadow-xl shadow-primary/20">
              <span className="text-2xl font-bold text-white uppercase">
                {selectedUser?.name ? selectedUser.name.trim().split(/\s+/).map(n => n[0]).join('').toUpperCase().substring(0, 2) : 'U'}
              </span>
            </div>
            <div className="text-center">
              <SheetTitle className="text-2xl font-bold">{selectedUser?.name}</SheetTitle>
              <SheetDescription className="text-sm font-medium">{selectedUser?.email}</SheetDescription>
            </div>
          </SheetHeader>

          <div className="space-y-6 py-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-muted/30 border border-border/50">
                <p className="text-[10px] uppercase font-black text-muted-foreground mb-1">Profession</p>
                <div className="flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold">{selectedUser?.profession}</span>
                </div>
              </div>
              <div className="p-4 rounded-2xl bg-muted/30 border border-border/50">
                <p className="text-[10px] uppercase font-black text-muted-foreground mb-1">Joined</p>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  <span className="text-sm font-bold">{selectedUser?.joined}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-black uppercase tracking-widest text-muted-foreground">Admin Actions</h4>
              <div className="grid gap-2">
                <Button 
                  variant="outline" 
                  className="w-full justify-start h-12 rounded-xl hover:bg-primary/5 hover:text-primary transition-all"
                  onClick={() => toast.info('Promotion pending...')}
                >
                  <ShieldAlert className="w-4 h-4 mr-3" /> Make Administrator
                </Button>
                {selectedUser?.status === 'Active' ? (
                  <Button 
                    variant="destructive" 
                    className="w-full justify-start h-12 rounded-xl bg-rose-500/10 text-rose-600 hover:bg-rose-600 hover:text-white border-none transition-all shadow-none"
                    onClick={() => handleStatusChange('Banned')}
                  >
                    <Trash2 className="w-4 h-4 mr-3" /> Ban Account
                  </Button>
                ) : (
                  <Button 
                    className="w-full justify-start h-12 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition-all shadow-lg shadow-emerald-500/20"
                    onClick={() => handleStatusChange('Active')}
                  >
                    <UserCheck className="w-4 h-4 mr-3" /> Reactivate Account
                  </Button>
                )}
              </div>
            </div>
          </div>

          <SheetFooter className="absolute bottom-6 left-6 right-6">
            <Button variant="ghost" className="w-full h-12 rounded-xl" onClick={() => setIsDrawerOpen(false)}>Close</Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
};

export default Users;
