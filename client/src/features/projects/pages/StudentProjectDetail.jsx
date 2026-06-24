import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProjectService } from '@/features/projects/services/projectService';
import useSEO from '@/hooks/useSEO';

import StudentProjectDetailHero from '@/features/projects/components/StudentProjectDetailHero';
import StudentProjectDetailContent from '@/features/projects/components/StudentProjectDetailContent';
import StudentProjectDetailSidebar from '@/features/projects/components/StudentProjectDetailSidebar';

export default function StudentProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);

  useSEO(
    project ? `${project.name} — Student Project` : 'Loading Project...',
    project ? `View details, pricing, and video demo for ${project.name}. Category: ${project.category}. Domain: ${project.domain || 'General'}.` : 'Loading project details...'
  );

  useEffect(() => {
    const fetchProject = async () => {
      try {
        setLoading(true);
        const data = await ProjectService.getProjectById(id);
        setProject(data.data);
      } catch (error) {
        console.error('Failed to fetch project:', error);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProject();
  }, [id]);

  const handleBack = () => navigate(location.state?.search ? `/student-projects?${location.state.search}` : '/student-projects');

  if (loading) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20 px-4 flex justify-center items-center" role="status" aria-label="Loading project details">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-[#39687a]" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background pt-32 pb-20 px-4 flex flex-col justify-center items-center">
        <h1 className="text-3xl font-bold text-foreground mb-4">Project Not Found</h1>
        <button id="student-project-detail-notfound-back" onClick={handleBack} className="px-6 py-3 bg-[#39687a] text-white rounded-xl font-bold dark:bg-white dark:text-[#031f30]">Back to Projects</button>
      </div>
    );
  }

  return (
    <motion.main
      className="min-h-screen bg-background pt-28 sm:pt-32 pb-20 px-4 sm:px-12 lg:px-16 font-sans"
      aria-label={`Project detail: ${project.name}`}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-[1530px] mx-auto">
        <button id="student-project-detail-back" onClick={handleBack} aria-label="Back to Student Projects" className="flex items-center gap-2 text-muted-foreground hover:text-foreground mb-8 transition-colors">
          <ArrowLeft size={20} aria-hidden="true" />
          <span className="font-medium">Back to Projects</span>
        </button>
        <StudentProjectDetailHero project={project} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <StudentProjectDetailContent project={project} />
          <StudentProjectDetailSidebar project={project} />
        </div>
      </div>
    </motion.main>
  );
}
