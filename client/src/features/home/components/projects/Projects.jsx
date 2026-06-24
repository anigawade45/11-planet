import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ShinyText from "@/components/ShinyText";
import ProjectCard from "./ProjectCard";

export default function Projects() {
  const [hovered, setHovered] = useState(null);

  const projectsArr = [
    {
      id: 1,
      title: "INSIGHT ENGINE",
      category: "DATA SCIENCE PROJECTS",
      slogan: "Unlocking insights through advanced data analytics",
      image: "https://images.unsplash.com/photo-1551288049-bbda38a5f35b?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: 2,
      title: "NEXUS WEB",
      category: "WEB DEVELOPMENT PROJECTS",
      slogan: "Building modern and scalable digital experiences",
      image: "https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: 3,
      title: "NEURAL CORE",
      category: "AI/ML PROJECTS",
      slogan: "Developing intelligent systems for the future",
      image: "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: 4,
      title: "STRATOS BIZ",
      category: "BUSINESS STUDIES PROJECTS",
      slogan: "Strategic market analysis and business intelligence",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: 5,
      title: "ACADEMIA X",
      category: "RESEARCH AND PH.D PROJECTS",
      slogan: "Academic excellence and innovative research support",
      image: "https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=1200"
    },
    {
      id: 6,
      title: "FORGE CUSTOM",
      category: "CUSTOM PROJECTS",
      slogan: "Tailored solutions for your unique requirements",
      image: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=1200"
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-transparent transition-colors duration-300" id="projects">
      {/* Dynamic Background Image */}
      <AnimatePresence>
        {hovered !== null && (
          <motion.div
            key={projectsArr[hovered].id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 z-0 pointer-events-none"
          >
            <div
              className="absolute inset-0 bg-cover bg-center blur-3xl scale-110"
              style={{ backgroundImage: `url(${projectsArr[hovered].image})` }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-afb/5 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-bs/5 blur-[120px] rounded-full translate-y-1/2 translate-x-1/2 pointer-events-none" />

      <div className="max-w-[1600px] mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center mb-20">
          <h2 className="text-3xl md:text-7xl font-black mb-2 md:mb-4 dark:text-white text-black leading-tight animate-fade-in">
            Our Projects
          </h2>

          <div className="max-w-xl mx-auto">
            <p className="section-subtitle">
              <ShinyText
                text="A cosmic collection of our most ambitious endeavors and technological breakthroughs across diverse domains."
                disabled={false}
                speed={3}
                className="section-subtitle"
              />
            </p>
          </div>
        </div>

        <div className="h-[600px] md:h-[500px] flex flex-col md:flex-row overflow-hidden border-2 border-bs/20 dark:border-cs/30 shadow-2xl">
          {projectsArr.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              hovered={hovered}
              setHovered={setHovered}
            />
          ))}
        </div>
      </div>
    </section>
  );
}