import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

// Feature elements
import useEmployees from '../hooks/useEmployees';
import EmployeeFilters from '../components/EmployeeFilters';
import EmployeeTable from '../components/EmployeeTable';
import EmployeeMobileGrid from '../components/EmployeeMobileGrid';
import EmployeeDetailsModal from '../components/EmployeeDetailsModal';
import EmployeeForm from '../components/EmployeeForm';
import { getFilteredEmployees } from '../utils/employeeUtils';

// Shared Components
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import '../css/Employees.css';

const ITEMS_PER_PAGE = 5;

const Employees = () => {
  const {
    employees,
    loading,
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
    handleFormSuccess
  } = useEmployees();

  const [currentPage, setCurrentPage] = useState(1);

  // Set document meta page details
  useEffect(() => {
    document.title = "11-Planet | Manage Employees";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', 'View, add, edit, or terminate employee profiles inside 11-Planet command deck.');
  }, []);

  // Reset pagination on filter change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters]);

  const filteredData = getFilteredEmployees(employees, filters);
  const totalPages = Math.max(1, Math.ceil(filteredData.length / ITEMS_PER_PAGE));
  
  // Slice data for pagination
  const paginatedData = React.useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredData.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredData, currentPage]);

  const handleOpenDetails = (employee) => {
    setDetailedEmployee(employee);
    setDetailsModalOpen(true);
  };

  const handleOpenEdit = (employee) => {
    setSelectedEmployee(employee);
    setDrawerOpen(true);
  };

  const handleOpenDelete = (id) => {
    setDeletingId(id);
    setDeleteModalOpen(true);
  };

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 employees-page"
      id="admin-employees-main"
    >
      {/* Header */}
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="employees-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">
            Manage Employees
          </h1>
          <p className="text-muted-foreground italic mt-1">
            Maintain employee directories, track join dates, roles, departments, and active statuses.
          </p>
        </div>

        <Button
          className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/20 h-11 px-6 rounded-xl font-medium transition-all"
          onClick={() => {
            setSelectedEmployee(null); // create mode
            setDrawerOpen(true);
          }}
          id="add-employee-btn"
        >
          <Plus className="w-5 h-5 mr-2" />
          Add New Employee
        </Button>
      </header>

      {/* Filters */}
      <EmployeeFilters filters={filters} setFilters={setFilters} />

      {/* Main View Container */}
      <div className="unified-card overflow-hidden" id="employees-table-container">
        {/* Desktop View Table */}
        <div className="hidden md:block">
          <EmployeeTable
            data={paginatedData}
            loading={loading}
            onView={handleOpenDetails}
            onEdit={handleOpenEdit}
            onDelete={handleOpenDelete}
            pagination={true}
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>

        {/* Mobile Feed */}
        <div className="md:hidden">
          <EmployeeMobileGrid
            data={paginatedData}
            loading={loading}
            onView={handleOpenDetails}
            onEdit={handleOpenEdit}
            onDelete={handleOpenDelete}
          />
          
          {/* Custom Mobile Pagination Wrapper */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between p-4 border-t border-border/50">
              <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === 1 || loading}
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  className="rounded-lg h-9 text-[10px] uppercase font-bold"
                >
                  Prev
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={currentPage === totalPages || loading}
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  className="rounded-lg h-9 text-[10px] uppercase font-bold"
                >
                  Next
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Form Dialog */}
      <EmployeeForm
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        employee={selectedEmployee}
        onSuccess={handleFormSuccess}
      />

      {/* Details Dialog Viewer */}
      <EmployeeDetailsModal
        open={detailsModalOpen}
        onClose={() => {
          setDetailsModalOpen(false);
          setDetailedEmployee(null);
        }}
        employee={detailedEmployee}
      />

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        title="Delete Employee Profile?"
        description="This action cannot be undone. This will permanently remove the employee profile and record from the command deck."
        onConfirm={handleDelete}
        confirmText="Delete Profile"
        cancelText="Keep Profile"
        variant="destructive"
      />
    </motion.main>
  );
};

export default Employees;
