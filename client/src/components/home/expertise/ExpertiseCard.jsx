import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

const ExpertiseCard = ({ item, index, isActive, isTouchDevice, handleCardClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative h-[250px] md:h-[420px] cursor-pointer"
      role="button"
      tabIndex={0}
      aria-label={`Explore ${item.title} expertise details`}
      onClick={() => handleCardClick(index, item.title)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleCardClick(index, item.title);
        }
      }}
    >
      {/* Card Container */}
      <motion.div
        layout
        animate={isActive ? "active" : "idle"}
        whileHover={!isTouchDevice ? "active" : undefined}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`relative h-full bg-card dark:bg-dsb-2/40 backdrop-blur-sm rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden border-2 transition-all duration-700 shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-cs/10 
        ${isActive
            ? "border-bs dark:border-cs"
            : "border-bs/20 dark:border-cs/30 group-hover:border-bs dark:group-hover:border-cs"
          }`}
      >
        {/* Background Image Layer */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          <motion.img
            layout
            variants={{
              idle: { scale: 1 },
              active: { scale: 1.1 }
            }}
            transition={{ duration: 1 }}
            src={item.image}
            alt={`${item.title} Expertise - 11-Planet Solutions`}
            width={350}
            height={420}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover opacity-70"
          />
          <div className="absolute inset-0 bg-linear-to-t from-background dark:from-dsb-1 via-transparent to-transparent opacity-60 dark:opacity-80" />
        </div>

        {/* Content Overlay */}
        <div className="relative z-10 h-full p-4 md:p-8 flex flex-col justify-end">
          {/* Title & Icon (Front State) */}
          <motion.div
            layout
            variants={{
              idle: { y: 0, opacity: 1 },
              active: { y: -100, opacity: 0 }
            }}
            transition={{ duration: 0.5 }}
            className="transition-all"
          >
            <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-white/80 dark:bg-dsb-2/80 backdrop-blur-md border border-bs/20 dark:border-cs/20 flex items-center justify-center text-bs dark:text-cs mb-2 md:mb-4 shadow-lg dark:shadow-2xl">
              <item.icon className="w-5 h-5 md:w-8 md:h-8" />
            </div>
            <h3 className="text-sm md:text-3xl font-black text-foreground dark:text-white leading-none mb-1 md:mb-2 uppercase tracking-tighter">
              {item.title}
            </h3>
            <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.2em] text-bs/60 dark:text-cs/60">
              {item.tag}
            </div>
          </motion.div>

          {/* Hover Details (Visible only on hover) */}
          <motion.div
            layout
            variants={{
              idle: { y: 50, opacity: 0 },
              active: { y: 0, opacity: 1 }
            }}
            transition={{ duration: 0.5 }}
            className="absolute inset-0 p-4 md:p-8 flex flex-col justify-end bg-linear-to-br from-afb/10 to-bs/10 dark:bg-none dark:bg-dsb-1/70 backdrop-blur-xl border border-white/30 shadow-[0_8px_32px_0_rgba(31,38,135,0.15)]"
          >
            <div className="mb-2 md:mb-4">
              <h3 className="text-sm md:text-2xl font-black text-white dark:text-cs mb-1 md:mb-4 uppercase tracking-tighter leading-none">
                {item.title}
              </h3>
              <p className="text-white/90 dark:text-white/90 text-[10px] md:text-base leading-tight md:leading-relaxed font-medium line-clamp-3 md:line-clamp-none">
                {item.description}
              </p>
            </div>

            <div className="space-y-2 md:space-y-4 hidden sm:block">
              <div className="text-[8px] md:text-[10px] font-black uppercase tracking-[0.3em] text-white/50 dark:text-cs/50">
                Technologies
              </div>
              <div className="flex flex-wrap gap-1 md:gap-2">
                {item.technologies.slice(0, 3).map((tech, i) => (
                  <span key={i} className="px-1.5 md:px-3 py-0.5 md:py-1 bg-white/10 dark:bg-white/5 border border-white/20 dark:border-white/10 rounded-full text-[8px] md:text-xs font-bold text-white dark:text-white/80">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-2 md:mt-6 pt-2 md:pt-4 border-t border-white/20 dark:border-white/10 flex items-center justify-between">
              <Link
                to={`/team?filter=${encodeURIComponent(item.title)}`}
                onClick={(e) => {
                  e.stopPropagation();
                }}
                className="flex items-center gap-1 md:gap-2 text-[10px] md:text-sm font-black uppercase tracking-widest text-white dark:text-white group/btn focus-visible:outline-hidden"
                aria-label={`Meet our ${item.title} team`}
              >
                <span>Meet Our Team</span>
                <ArrowUpRight className="w-3 h-3 md:w-4 md:h-4 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ExpertiseCard;
