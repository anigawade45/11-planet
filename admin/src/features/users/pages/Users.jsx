import React from 'react';
import DataTable from '@/components/shared/DataTable';
import { getUserInitials } from '@/lib/utils';
import StatusBadge from '@/components/shared/StatusBadge';
import { Button } from '@/components/ui/button';
import { Eye, Trash2 } from 'lucide-react';
import useUsers from '../hooks/useUsers';
import UserMobileGrid from '../components/UserMobileGrid';
import UserDetailDrawer from '../components/UserDetailDrawer';

const Users = () => {
  const {
    users,
    loading,
    selectedUser,
    isDrawerOpen,
    setIsDrawerOpen,
    filters,
    setFilters,
    handleView,
    handleStatusChange
  } = useUsers();

  const columns = [
    {
      key: 'name',
      label: 'User',
      sortable: true,
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center font-bold text-[10px] text-primary">
            {getUserInitials(row.name)}
          </div>
          <div>
            <p className="text-sm font-bold">{row.name}</p>
            <p className="text-[10px] text-muted-foreground uppercase font-black">{row.email}</p>
          </div>
        </div>
      )
    },
    { key: 'joined', label: 'Joined Date', sortable: true },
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
          <p className="text-muted-foreground italic">Monitor and moderate registered users.</p>
        </div>
      </div>

      <DataTable
        columns={columns}
        data={users}
        loading={loading}
        onSearch={(val) => setFilters({ ...filters, search: val })}
        className="hidden md:block"
      />

      <UserMobileGrid users={users} handleView={handleView} />

      <UserDetailDrawer 
        isOpen={isDrawerOpen} 
        onOpenChange={setIsDrawerOpen}
        selectedUser={selectedUser}
        handleStatusChange={handleStatusChange}
      />
    </div>
  );
};

export default Users;
