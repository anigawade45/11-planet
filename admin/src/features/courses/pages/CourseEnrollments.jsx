import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

// Refactored courses/enrollments elements
import useEnrollments from '../hooks/useEnrollments';
import EnrollmentFilters from '../components/EnrollmentFilters';
import EnrollmentTable from '../components/EnrollmentTable';
import EnrollmentMobileGrid from '../components/EnrollmentMobileGrid';
import ProcessEnrollmentDialog from '../components/ProcessEnrollmentDialog';
import { getFilteredEnrollments } from '../utils/coursesUtils';

const CourseEnrollments = ({ isEmbedded = false }) => {
  const {
    enrollments,
    loading,
    filters,
    setFilters,
    dialogOpen,
    setDialogOpen,
    selectedEnrollment,
    actionStatus,
    adminMessage,
    setAdminMessage,
    submitting,
    handleOpenActionDialog,
    handleUpdateStatus
  } = useEnrollments();

  useEffect(() => {
    if (!isEmbedded) {
      document.title = "11-Planet | Course Enrollments";
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', 'Review and process student course enrollment requests, contact applicants, and confirm registrations.');
    }
  }, [isEmbedded]);

  const filteredData = getFilteredEnrollments(enrollments, filters);

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 enrollments-page"
      id="admin-course-enrollments-main"
      aria-label="Course Enrollments Manager"
    >
      {!isEmbedded && (
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="enrollments-header">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">Course Enrollments</h1>
            <p className="text-muted-foreground italic mt-1">Review student enrollment requests, contact applicants, and confirm registrations.</p>
          </div>
        </header>
      )}

      {/* Filter Section */}
      <EnrollmentFilters filters={filters} setFilters={setFilters} />

      {/* Grid Container */}
      <div className="unified-card overflow-hidden" id="enrollments-table-container">
        {/* Desktop View Table */}
        <div className="hidden md:block">
          <EnrollmentTable
            data={filteredData}
            loading={loading}
            onOpenAction={handleOpenActionDialog}
          />
        </div>

        {/* Mobile View Grid & Skeletons */}
        <EnrollmentMobileGrid
          data={filteredData}
          loading={loading}
          onOpenAction={handleOpenActionDialog}
        />
      </div>

      {/* Confirmation Actions Dialog Modal */}
      <ProcessEnrollmentDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        selectedEnrollment={selectedEnrollment}
        actionStatus={actionStatus}
        adminMessage={adminMessage}
        setAdminMessage={setAdminMessage}
        submitting={submitting}
        onConfirm={handleUpdateStatus}
      />
    </motion.section>
  );
};

export default CourseEnrollments;
