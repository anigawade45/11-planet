import { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { toast } from 'sonner';
import { motion } from 'framer-motion';
import { ProjectService } from '@/features/projects/services/projectService';
import StarField from '@/components/shared/StarField';
import useSEO from '@/hooks/useSEO';

import ResearchHero from '@/features/research/components/ResearchHero';
import ResearchPillars from '@/features/research/components/ResearchPillars';
import ResearchRoadmap from '@/features/research/components/ResearchRoadmap';
import ResearchInquiryForm from '@/features/research/components/ResearchInquiryForm';

const Research = () => {
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({ fullName: '', email: '', contactNo: '', researchTopic: '', domain: '', message: '' });
  const [documentFile, setDocumentFile] = useState(null);

  useSEO(
    'Research Paper Assistance — Publish in International Journals',
    'Get expert guidance to publish your academic research in international journals. 11-Planet provides mentorship on literature mapping, LaTeX formatting, and plagiarism audits.'
  );

  useEffect(() => {
    if (user) {
      setFormData(prev => ({ ...prev, fullName: user.fullName || '', email: user.primaryEmailAddress?.emailAddress || '' }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) setDocumentFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.domain || !formData.researchTopic || !formData.message || !documentFile) {
      toast.error('Please fill in all required fields and upload the required document.'); return;
    }
    setLoading(true);
    try {
      const submitData = new FormData();
      Object.entries(formData).forEach(([key, val]) => submitData.append(key, val));
      submitData.append('document', documentFile);
      await ProjectService.submitResearchInquiry(submitData, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Inquiry submitted successfully! Our research team will contact you shortly.');
      setFormData(prev => ({ ...prev, researchTopic: '', domain: '', message: '' }));
      setDocumentFile(null);
      const fi = document.getElementById('research-document-upload');
      if (fi) fi.value = '';
    } catch (err) {
      console.error(err);
      toast.error(err.response?.data?.message || 'Failed to submit inquiry. Please try again later.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.main
      className="relative min-h-screen bg-background overflow-hidden text-foreground pt-24 pb-20"
      aria-label="Research paper assistance"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <h1 className="sr-only">Research Paper Assistance — Turn Academic Projects Into Published Papers | 11-Planet</h1>
      <StarField />
      <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-primary/10 blur-[100px] sm:blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-neon-cyan/5 blur-[100px] sm:blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-24">
        <ResearchHero />
        <ResearchPillars />
        <ResearchRoadmap />
        <ResearchInquiryForm formData={formData} documentFile={documentFile} loading={loading} onInputChange={handleInputChange} onFileChange={handleFileChange} onSubmit={handleSubmit} />
      </div>
    </motion.main>
  );
};

export default Research;
