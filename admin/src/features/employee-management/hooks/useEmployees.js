import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as employeeApi from '../apis/employeeApi';
import { DEFAULT_EMPLOYEE_FILTERS } from '../constants/employeeConstants';
import { MOCK_EMPLOYEES } from '../data/mockEmployees';

/**
 * Custom React hook to manage employee listings lifecycle, drawer states,
 * filtering, details modal, and deletion triggers.
 */
export const useEmployees = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState(DEFAULT_EMPLOYEE_FILTERS);
  const [isLocalMode, setIsLocalMode] = useState(false);

  // Modals & form drawer configurations
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedEmployee, setSelectedEmployee] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  
  // Details Modal configuration
  const [detailsModalOpen, setDetailsModalOpen] = useState(false);
  const [detailedEmployee, setDetailedEmployee] = useState(null);

  /**
   * Fetches the employee items from API. Falls back to mock data if offline.
   */
  const fetchInitialData = useCallback(async () => {
    try {
      setLoading(true);
      const response = await employeeApi.getEmployees();
      if (response?.data?.success) {
        setEmployees(response.data.data);
        setIsLocalMode(false);
      } else {
        // Fallback if structure is unexpected
        setEmployees(MOCK_EMPLOYEES);
        setIsLocalMode(true);
      }
    } catch (error) {
      console.warn('[Employee Hook] Live fetch failed. Reverting to mock dataset fallback.', error);
      setEmployees(MOCK_EMPLOYEES);
      setIsLocalMode(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchInitialData();
  }, [fetchInitialData]);

  /**
   * Deletes an employee
   */
  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      setLoading(true);
      if (isLocalMode) {
        // Local simulation
        setEmployees(prev => prev.filter(emp => emp._id !== deletingId && emp.id !== deletingId));
        toast.success('Employee deleted successfully (Mock Mode)');
      } else {
        await employeeApi.deleteEmployee(deletingId);
        setEmployees(prev => prev.filter(emp => emp._id !== deletingId && emp.id !== deletingId));
        toast.success('Employee deleted successfully');
      }
    } catch (error) {
      console.warn("Delete failed. Simulating locally.", error);
      // Fallback local deletion
      setEmployees(prev => prev.filter(emp => emp._id !== deletingId && emp.id !== deletingId));
      toast.success('Employee deleted successfully (Mock Fallback)');
    } finally {
      setDeleteModalOpen(false);
      setDeletingId(null);
      setLoading(false);
    }
  };

  /**
   * Synchronizes list state following successful creation/editing drawer form submit
   */
  const handleFormSuccess = (newData) => {
    if (selectedEmployee) {
      // Edit mode
      setEmployees(prev => prev.map(emp => 
        (emp._id === newData._id || emp.employeeId === newData.employeeId) ? newData : emp
      ));
    } else {
      // Create mode
      setEmployees(prev => [newData, ...prev]);
    }
  };

  return {
    employees,
    setEmployees,
    loading,
    setLoading,
    filters,
    setFilters,
    drawerOpen,
    setDrawerOpen,
    selectedEmployee,
    setSelectedEmployee,
    deleteModalOpen,
    setDeleteModalOpen,
    deletingId,
    setDeletingId,
    detailsModalOpen,
    setDetailsModalOpen,
    detailedEmployee,
    setDetailedEmployee,
    handleDelete,
    handleFormSuccess,
    isLocalMode,
    refetch: fetchInitialData
  };
};

export default useEmployees;
