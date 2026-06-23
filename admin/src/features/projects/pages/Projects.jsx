import React, { useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Plus, Filter } from 'lucide-react';
import { motion } from 'framer-motion';

// Refactored Projects feature elements
import useProjects from '../hooks/useProjects';
import ProjectFilters from '../components/ProjectFilters';
import ProjectGrid from '../components/ProjectGrid';
import { getFilteredProjects } from '../utils/projectsUtils';

// Standard Components
import ProjectForm from '@/features/projects/components/ProjectForm';
import ConfirmDialog from '@/components/shared/ConfirmDialog';

const Projects = () => {
  const {
    projects,
    loading,
    search,
    setSearch,
    selectedCategory,
    setSelectedCategory,
    selectedSubcategory,
    setSelectedSubcategory,
    showFilters,
    setShowFilters,
    formOpen,
    setFormOpen,
    selectedProject,
    setSelectedProject,
    deleteModalOpen,
    setDeleteModalOpen,
    deletingId,
    setDeletingId,
    clearFilters,
    handleDelete,
    handleFormSuccess
  } = useProjects();

  useEffect(() => {
    document.title = "11-Planet | Student Projects";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', 'Manage, view, edit and seed student capstone projects for school, diploma, UG, and PG divisions on 11-Planet.');
  }, []);

  const filteredData = getFilteredProjects(projects, {
    search,
    selectedCategory,
    selectedSubcategory
  });

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-6 pb-20 student-projects-page"
      id="admin-projects-main"
    >
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4" id="projects-header">
        <div>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tight text-gradient-white uppercase">Student Projects</h1>
          <p className="text-muted-foreground italic mt-1">Manage and deploy student capstones and project releases.</p>
        </div>

        <div className="flex gap-3">
          <Button
            variant={showFilters ? "default" : "outline"}
            className={cn(
              "border-border/50 shadow-sm transition-all h-11 px-6 rounded-xl font-black uppercase tracking-widest text-xs",
              showFilters ? "bg-primary text-primary-foreground" : "bg-card hover:bg-muted"
            )}
            onClick={() => setShowFilters(!showFilters)}
            id="toggle-projects-filters-btn"
          >
            <Filter className="w-4 h-4 mr-2" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
          <Button
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/20 h-11 px-6 rounded-xl font-black uppercase tracking-widest text-xs transition-all"
            onClick={() => {
              setSelectedProject(null);
              setFormOpen(true);
            }}
            id="add-project-btn"
          >
            <Plus className="w-4 h-4 mr-2" />
            New Project
          </Button>
        </div>
      </header>

      <div className="flex flex-col xl:flex-row gap-8 items-start relative overflow-hidden" id="projects-content-container">
        {/* Filters sidebar wrapper (Sliding sidebar panel / mobile adapt wrapper) */}
        <ProjectFilters
          search={search}
          setSearch={setSearch}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedSubcategory={selectedSubcategory}
          setSelectedSubcategory={setSelectedSubcategory}
          showFilters={showFilters}
          setShowFilters={setShowFilters}
        />

        {/* Dynamic Project items grid panel */}
        <div className="flex-1 w-full relative">
          <ProjectGrid
            data={filteredData}
            loading={loading}
            showFilters={showFilters}
            onEdit={(project) => {
              setSelectedProject(project);
              setFormOpen(true);
            }}
            onDelete={(id) => {
              setDeletingId(id);
              setDeleteModalOpen(true);
            }}
            clearFilters={clearFilters}
          />
        </div>
      </div>

      {/* Creation and editing drawer form slide */}
      {formOpen && (
        <ProjectForm
          open={formOpen}
          onClose={() => setFormOpen(false)}
          project={selectedProject}
          onSuccess={handleFormSuccess}
        />
      )}

      {/* Deletion Dialog Confirmation */}
      <ConfirmDialog
        open={deleteModalOpen}
        onOpenChange={setDeleteModalOpen}
        title="Delete Capstone?"
        description="This will permanently delete this project from the database. This action cannot be undone."
        onConfirm={handleDelete}
        confirmText="Delete Project"
        cancelText="Cancel"
        variant="destructive"
      />
    </motion.main>
  );
};

export default Projects;
