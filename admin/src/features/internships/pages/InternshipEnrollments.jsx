import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

// Refactored InternshipEnrollments elements
import useInternshipEnrollments from '../hooks/useInternshipEnrollments';
import InternshipEnrollmentFilters from '../components/InternshipEnrollmentFilters';
import InternshipEnrollmentTable from '../components/InternshipEnrollmentTable';
import InternshipEnrollmentMobileGrid from '../components/InternshipEnrollmentMobileGrid';
import ProcessInternshipDialog from '../components/ProcessInternshipDialog';
import { getFilteredApplications } from '../utils/internshipsUtils';

const InternshipEnrollments = ({ isEmbedded = false }) => {
  const {
    applications,
    loading,
    filters,
    setFilters,
    dialogOpen,
    setDialogOpen,
    selectedApplication,
    actionStatus,
    adminNotes,
    setAdminNotes,
    submitting,
    handleOpenActionDialog,
    handleUpdateStatus
  } = useInternshipEnrollments();

  useEffect(() => {
    if (!isEmbedded) {
      document.title = "11-Planet | Internship Applications";
      let metaDesc = document.querySelector('meta[name="description"]');
      if (!metaDesc) {
        metaDesc = document.createElement('meta');
        metaDesc.setAttribute('name', 'description');
        document.head.appendChild(metaDesc);
      }
      metaDesc.setAttribute('content', 'Review applicant qualifications, resumes, contact details, and sync profile connections.');
    }
  }, [isEmbedded]);

  const filteredData = getFilteredApplications(applications, filters);

  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="space-y-6 enrollments-page"
      id="admin-internship-enrollments-main"
      aria-label="Internship Enrollments Manager"
    >
      {!isEmbedded && (
        <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="enrollments-header">
          <div>
            <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">Internship Enrollments</h1>
            <p className="text-muted-foreground italic mt-1">Review applicant qualifications, contact details, and sync profile connections.</p>
          </div>
        </header>
      )}

      {/* Filters Bar */}
      <InternshipEnrollmentFilters filters={filters} setFilters={setFilters} />

      {/* Grid Container */}
      <div className="unified-card overflow-hidden" id="enrollments-table-container">
        {/* Desktop View Table */}
        <div className="hidden md:block">
          <InternshipEnrollmentTable
            data={filteredData}
            loading={loading}
            onOpenAction={handleOpenActionDialog}
          />
        </div>

        {/* Mobile Cards Feed */}
        <InternshipEnrollmentMobileGrid
          data={filteredData}
          loading={loading}
          onOpenAction={handleOpenActionDialog}
        />
      </div>

      {/* Confirmation approval dialog modal */}
      <ProcessInternshipDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        selectedApplication={selectedApplication}
        actionStatus={actionStatus}
        adminNotes={adminNotes}
        setAdminNotes={setAdminNotes}
        submitting={submitting}
        onConfirm={handleUpdateStatus}
      />
    </motion.section>
  );
};

export default InternshipEnrollments;
