import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { getUsersList } from '../apis/usersApi';
import { MOCK_USERS } from '../data/mockUsers';

export const useUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedUser, setSelectedUser] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [filters, setFilters] = useState({ search: '', page: 1 });

  useEffect(() => {
    const fetchUsers = async () => {
      setLoading(true);
      try {
        const response = await getUsersList();
        if (response.data.success) {
          const mappedUsers = response.data.users.map(u => ({
            id: u._id,
            name: u.username || 'N/A',
            email: u.email || 'N/A',
            joined: new Date(u.createdAt).toLocaleDateString(),
            status: u.status || 'Active'
          }));
          setUsers(mappedUsers);
        }
      } catch (error) {
        console.warn('[Users Hook] Live fetch failed. Reverting to local mock fallback.', error);
        const mappedUsers = MOCK_USERS.map(u => ({
          id: u._id,
          name: u.username || 'N/A',
          email: u.email || 'N/A',
          joined: new Date(u.createdAt).toLocaleDateString(),
          status: u.status || 'Active'
        }));
        setUsers(mappedUsers);
        toast.error("Failed to load live users. Loaded mock fallback.");
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, [filters]);

  const handleView = (user) => {
    setSelectedUser(user);
    setIsDrawerOpen(true);
  };

  const handleStatusChange = (status) => {
    if (!selectedUser) return;
    toast.success(`User ${selectedUser.name} is now ${status}`);
    setUsers(prevUsers => prevUsers.map(u => u.id === selectedUser.id ? { ...u, status } : u));
    setIsDrawerOpen(false);
  };

  return {
    users,
    loading,
    selectedUser,
    isDrawerOpen,
    setIsDrawerOpen,
    filters,
    setFilters,
    handleView,
    handleStatusChange
  };
};

export default useUsers;
