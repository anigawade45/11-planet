import { motion, AnimatePresence } from "framer-motion";

const ProjectCard = ({ project, index, hovered, setHovered }) => {
  const isCurrentHovered = hovered === index;
  const isAnyCardHovered = hovered !== null;

  return (
    <motion.div
      layout
      role="button"
      tabIndex={0}
      aria-label={`View details for project ${project.title}`}
      onClick={() => setHovered(isCurrentHovered ? null : index)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setHovered(isCurrentHovered ? null : index);
        }
      }}
      onMouseEnter={() => setHovered(index)}
      onMouseLeave={() => setHovered(null)}
      transition={{
        layout: { duration: 0.9, ease: [0.16, 1, 0.3, 1] }
      }}
      className={`relative cursor-pointer group overflow-hidden
        ${isCurrentHovered ? "flex-[3]" : isAnyCardHovered ? "flex-[0.8]" : "flex-1"}`}
    >
      <div
        className={`absolute inset-0 transition-all duration-1000 ease-out overflow-hidden
          ${isAnyCardHovered && !isCurrentHovered ? "blur-[4px] opacity-40 grayscale" : "blur-0 opacity-100 grayscale-0"}`}
      >
        <motion.div
          className="absolute inset-x-[-10%] inset-y-0 bg-cover bg-center will-change-transform"
          style={{ backgroundImage: `url(${project.image})` }}
          animate={{
            scale: isCurrentHovered ? 1.02 : 1.08,
            x: isCurrentHovered ? "2%" : "-2%"
          }}
          transition={{
            duration: 1.5,
            ease: [0.22, 1, 0.36, 1]
          }}
        />
      </div>

      {/* Dark Overlay */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${isCurrentHovered ? "bg-black/30" : "bg-black/60"}`} />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-end p-6 md:p-12 text-white">
        <div className="overflow-hidden">
          <AnimatePresence mode="wait">
            {isCurrentHovered ? (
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
                <h3 className="text-2xl md:text-6xl lg:text-7xl font-black tracking-tighter leading-none uppercase">
                  {project.title}
                </h3>
                <p className="text-sm md:text-lg font-medium text-white/80 max-w-md mb-4 bg-black/20 backdrop-blur-sm p-3 border-l-2 border-bs transition-all">
                  {project.slogan}
                </p>
              </motion.div>
            ) : (
              <motion.div
                key="collapsed"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full"
              >
                <span className="text-xs md:text-sm font-black tracking-[0.2em] text-white/60 uppercase whitespace-nowrap md:[writing-mode:vertical-rl] rotate-0 md:rotate-180">
                  {project.category}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Subtle Border Line */}
      <div className="absolute right-0 top-0 w-full h-px md:w-px md:h-full bg-white/10 z-20" />
    </motion.div>
  );
};

export default ProjectCard;
