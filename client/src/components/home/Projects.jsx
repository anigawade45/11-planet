import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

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
    <section className="py-24 relative overflow-hidden bg-background dark:bg-dsb-1 transition-colors duration-300" id="projects">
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
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-black text-foreground dark:text-white leading-tight tracking-tight mb-6"
          >
            Our Projects
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-xl"
          >
            <p className="text-bs dark:text-cs text-xl font-medium leading-relaxed opacity-80 transition-colors">
              A cosmic collection of our most ambitious endeavors and technological breakthroughs across diverse domains.
            </p>
            <div className="h-0.5 w-24 bg-bs/40 dark:bg-cs/40 mx-auto mt-6 transition-colors" />
          </motion.div>
        </div>

        <div className="h-[500px] flex overflow-hidden border-2 border-bs/20 dark:border-cs/30 shadow-2xl">
          {projectsArr.map((project, index) => (
            <motion.div
              layout
              key={project.id}
              onMouseEnter={() => setHovered(index)}
              onMouseLeave={() => setHovered(null)}
              transition={{
                layout: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
              }}
              className={`relative cursor-pointer group overflow-hidden
                ${hovered === index ? "flex-[3]" : hovered !== null ? "flex-[0.8]" : "flex-1"}`}
            >
              <div
                className={`absolute inset-0 transition-all duration-1000 ease-out overflow-hidden
                  ${hovered !== null && hovered !== index ? "blur-[4px] opacity-40 grayscale" : "blur-0 opacity-100 grayscale-0"}`}
              >
                <motion.div
                  className="absolute inset-x-[-10%] inset-y-0 bg-cover bg-center will-change-transform"
                  style={{ backgroundImage: `url(${project.image})` }}
                  animate={{
                    scale: hovered === index ? 1.02 : 1.08,
                    x: hovered === index ? "2%" : "-2%"
                  }}
                  transition={{
                    duration: 1.5,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                />
              </div>

              {/* Dark Overlay */}
              <div className={`absolute inset-0 transition-opacity duration-700 ${hovered === index ? "bg-black/30" : "bg-black/60"}`} />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-8 md:p-12 text-white">
                <div className="overflow-hidden">
                  <AnimatePresence mode="wait">
                    {hovered === index ? (
                      <motion.div
                        key="hovered"
                        initial={{ y: "100%", opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: "100%", opacity: 0 }}
                        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                        className="flex flex-col gap-2"
                      >
                        <span className="text-xs md:text-sm font-black tracking-[0.5em] text-white/70 uppercase">
                          {project.category}
                        </span>
                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none uppercase">
                          {project.title}
                        </h2>
                        <p className="text-base md:text-lg font-medium text-white/80 max-w-md mb-4 bg-black/20 backdrop-blur-sm p-3 border-l-2 border-bs transition-all">
                          {project.slogan}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="collapsed"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex flex-col items-center"
                      >
                        <span className="text-sm font-black tracking-[0.2em] text-white/60 uppercase whitespace-nowrap" style={{ writingMode: 'vertical-rl' }}>
                          {project.category}
                        </span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Subtle Border Line */}
              <div className="absolute right-0 top-0 w-px h-full bg-white/10 z-20" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}