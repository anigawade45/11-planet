import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Plus } from 'lucide-react';

// Refactored features/internships elements
import useInternships from '../hooks/useInternships';
import InternshipFilters from '../components/InternshipFilters';
import InternshipTable from '../components/InternshipTable';
import InternshipMobileGrid from '../components/InternshipMobileGrid';
import { getFilteredInternships } from '../utils/internshipsUtils';

// Standard Components
import InternshipForm from '@/features/internships/components/InternshipForm';
import ConfirmDialog from '@/components/shared/ConfirmDialog';
import InternshipEnrollments from './InternshipEnrollments';
import '../css/Internships.css';

const Internships = () => {
  const [activeTab, setActiveTab] = useState('internships');

  const {
    internships,
    loading,
    filters,
    setFilters,
    drawerOpen,
    setDrawerOpen,
    selectedInternship,
    setSelectedInternship,
    deleteModalOpen,
    setDeleteModalOpen,
    deletingId,
    setDeletingId,
    handleDelete,
    handleFormSuccess
  } = useInternships();

  useEffect(() => {
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }

    if (activeTab === 'internships') {
      document.title = "11-Planet | Manage Internships";
      metaDesc.setAttribute('content', 'Create, edit, and keep track of all internship postings on the 11-Planet admin panel.');
    } else {
      document.title = "11-Planet | Internship Applications";
      metaDesc.setAttribute('content', 'Review applicant qualifications, resumes, contact details, and sync profile connections.');
    }
  }, [activeTab]);

  const filteredData = getFilteredInternships(internships, filters);

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 internships-page"
      id="admin-internships-main"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="internships-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">
            {activeTab === 'internships' ? 'Manage Internships' : 'Internship Enrollments'}
          </h1>
          <p className="text-muted-foreground italic mt-1">
            {activeTab === 'internships'
              ? 'Create, edit, and keep track of all internship postings.'
              : 'Review applicant qualifications, motivation letters, download resumes, and sync profile connections.'}
          </p>
        </div>

        {activeTab === 'internships' && (
          <Button
            className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-600/20 h-11 px-6 rounded-xl font-medium transition-all"
            onClick={() => {
              setSelectedInternship(null); // create mode
              setDrawerOpen(true);
            }}
            id="add-internship-btn"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add New Internship
          </Button>
        )}
      </header>

      {/* Tabs */}
      <div className="flex border-b border-border/30 gap-2 mb-6" id="internships-tabs-nav">
        <button
          onClick={() => setActiveTab('internships')}
          id="tab-internships-list"
          className={cn(
            "pb-3 px-6 font-bold text-sm border-b-2 transition-all uppercase tracking-wider cursor-pointer",
            activeTab === 'internships'
              ? "border-violet-600 text-violet-600 dark:text-violet-400"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          Internships List
        </button>
        <button
          onClick={() => setActiveTab('applications')}
          id="tab-internship-enrollments"
          className={cn(
            "pb-3 px-6 font-bold text-sm border-b-2 transition-all uppercase tracking-wider cursor-pointer",
            activeTab === 'applications'
              ? "border-violet-600 text-violet-600 dark:text-violet-400"
              : "border-transparent text-muted-foreground hover:text-foreground"
          )}
        >
          Internship Enrollments
        </button>
      </div>

      {activeTab === 'applications' ? (
        <InternshipEnrollments isEmbedded={true} />
      ) : (
        <>
          <section aria-label="Internship Listings View" id="internships-list-section" className="space-y-6">
            {/* Filter Bar */}
            <InternshipFilters filters={filters} setFilters={setFilters} />

            <div className="unified-card overflow-hidden" id="internships-table-container">
              {/* Desktop Table View */}
              <div className="hidden md:block">
                <InternshipTable
                  data={filteredData}
                  loading={loading}
                  onEdit={(row) => {
                    setSelectedInternship(row);
                    setDrawerOpen(true);
                  }}
                  onDelete={(id) => {
                    setDeletingId(id);
                    setDeleteModalOpen(true);
                  }}
                />
              </div>

              {/* Mobile Cards Feed */}
              <InternshipMobileGrid
                data={filteredData}
                loading={loading}
                onEdit={(row) => {
                  setSelectedInternship(row);
                  setDrawerOpen(true);
                }}
                onDelete={(id) => {
                  setDeletingId(id);
                  setDeleteModalOpen(true);
                }}
              />
            </div>

            {/* Creation/Editing slide form */}
            <InternshipForm
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              internship={selectedInternship}
              onSuccess={handleFormSuccess}
            />

            {/* Deletion Dialog Confirmation */}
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
          </section>
        </>
      )}
    </motion.main>
  );
};

export default Internships;
