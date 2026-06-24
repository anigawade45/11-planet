import { useState, useEffect } from 'react';
import { useUser } from '@clerk/clerk-react';
import { motion } from 'framer-motion';
import StarField from '@/components/shared/StarField';
import useSEO from '@/hooks/useSEO';

import CustomProjectsHero from '@/features/custom-projects/components/CustomProjectsHero';
import CustomProjectsPillars from '@/features/custom-projects/components/CustomProjectsPillars';
import CustomProjectsRoadmap from '@/features/custom-projects/components/CustomProjectsRoadmap';
import CustomProjectsForm from '@/features/custom-projects/components/CustomProjectsForm';

const CustomProjects = () => {
  const { user } = useUser();

  useSEO(
    'Custom Project Development — Build Your Engineering Idea',
    'Submit your custom mechatronics, hardware, AI/ML, or software project idea to 11-Planet. Our engineers provide expert mentorship and integration blueprints to bring your product to life.'
  );

  const initialFormData = {
    projectName: '',
    student1Name: user?.fullName || '',
    student1Email: user?.primaryEmailAddress?.emailAddress || '',
    student1Contact: '',
    student2Name: '',
    student2Email: '',
    student2Contact: '',
    domain: '',
    techStack: '',
    projectIdea: '',
  };

  return (
    <motion.main
      className="relative min-h-screen bg-background overflow-hidden text-foreground pt-24 pb-20"
      aria-label="Custom project development"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <h1 className="sr-only">Custom Project Development — Bring Your Engineering Ideas to Life | 11-Planet</h1>
      <StarField />
      <div className="absolute top-[-10%] left-[-10%] w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] rounded-full bg-primary/10 blur-[100px] sm:blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] rounded-full bg-neon-cyan/5 blur-[100px] sm:blur-[120px] pointer-events-none" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 space-y-24">
        <CustomProjectsHero />
        <CustomProjectsPillars />
        <CustomProjectsRoadmap />
        <CustomProjectsForm initialFormData={initialFormData} />
      </div>
    </motion.main>
  );
};

export default CustomProjects;
