import { useState, useEffect, useCallback } from 'react';
import { toast } from 'sonner';
import * as projectsApi from '../apis/projectsApi';
import ProjectsTracker from '../lib/projectsTracker';
import { MOCK_PROJECTS } from '../data/mockProjects';

/**
 * Custom React hook to manage capstone projects registry state, search queries,
 * classifications, slide filters panels, and deletion cycles.
 */
export const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Search & classification state parameters
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSubcategory, setSelectedSubcategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  // Form Drawer & Deletion Dialog modal configurations
  const [formOpen, setFormOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  /**
   * Fetches project items. Reverts to local mock datasets fallback on errors.
   */
  const fetchProjects = useCallback(async () => {
    try {
      setLoading(true);
      ProjectsTracker.logFetchStart();
      const { data } = await projectsApi.getProjects();
      const items = data.data || [];
      setProjects(items);
      ProjectsTracker.logFetchSuccess(items.length);
    } catch (error) {
      console.warn('[Projects Hook] API fetch failed. Using fallback mock datasets.', error);
      setProjects(MOCK_PROJECTS);
      toast.error("Failed to load live projects. Loaded mock fallback.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  /**
   * Resets search text fields and dropdown classifications selection parameters
   */
  const clearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
    setSelectedSubcategory('All');
  };

  /**
   * Deletes a project posting permanently
   */
  const handleDelete = async () => {
    if (!deletingId) return;
    try {
      setLoading(true);
      await projectsApi.deleteProject(deletingId);
      setProjects(prev => prev.filter(p => p._id !== deletingId));
      ProjectsTracker.logDelete(deletingId);
      toast.success('Project deleted successfully');
    } catch (error) {
      console.error("Delete failed:", error);
      toast.error('Failed to delete project');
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
    if (selectedProject) {
      setProjects(prev => prev.map(p => p._id === newData._id ? newData : p));
    } else {
      setProjects(prev => [newData, ...prev]);
    }
    setFormOpen(false);
  };

  return {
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
    handleFormSuccess,
    refetch: fetchProjects
  };
};

export default useProjects;
