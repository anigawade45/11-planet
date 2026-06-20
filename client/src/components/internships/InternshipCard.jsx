import React from 'react';
import { motion } from 'framer-motion'; // eslint-disable-line no-unused-vars
import '@/components/internships/styles/InternshipCard.css';
import { Link } from 'react-router-dom';
import { Monitor, Microscope, Cpu, Palette, Briefcase, Clock } from 'lucide-react';

const domainIcons = {
  "Software": Monitor,
  "Research": Microscope,
  "Hardware": Cpu,
  "Design": Palette,
  "Business": Briefcase,
};

const domainGradients = {
  "Software": "from-cyan-500/20 to-blue-500/20",
  "Research": "from-blue-500/20 to-indigo-500/20",
  "Hardware": "from-emerald-500/20 to-teal-500/20",
  "Design": "from-pink-500/20 to-rose-500/20",
  "Business": "from-orange-500/20 to-amber-500/20",
};

const typeStyles = {
  online: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  offline: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  hybrid: "bg-amber-500/10 text-amber-400 border-amber-500/20"
};

export default function InternshipCard({ id, title, domain, type, duration, stipend, skills, poster, accentColor = "#7c3aed", variant = "horizontal", description, showFullDescription }) {
  const Icon = domainIcons[domain] || Briefcase;

  const isVertical = variant === "vertical";

  const visibleSkills = skills?.slice(0, isVertical ? 2 : 4) || [];
  const extraSkillsCount = Math.max(0, (skills?.length || 0) - (isVertical ? 2 : 4));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{
        y: -5,
        boxShadow: `0 15px 40px ${accentColor}25`,
        borderColor: `${accentColor}50`
      }}
      transition={{ duration: 0.4 }}
      className={`group relative flex ${isVertical ? 'flex-col min-h-[460px]' : 'flex-col md:flex-row'} bg-card border border-border/50 rounded-3xl overflow-hidden transition-all shadow-sm`}
    >
      {/* Thumbnail / Gradient */}
      <div className={`${isVertical ? 'w-full h-52 md:h-72' : 'h-48 md:h-64 md:w-96 md:self-stretch'} relative overflow-hidden shrink-0 bg-gradient-to-br ${domainGradients[domain] || "from-slate-800 to-slate-900"}`}>
        {poster ? (
          <img src={poster} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center opacity-30">
            <Icon size={isVertical ? 64 : 48} className="text-foreground" />
          </div>
        )}
        <div className={`absolute inset-0 bg-gradient-to-t ${isVertical ? 'from-slate-950/40' : 'md:bg-gradient-to-r from-slate-950/60'} to-transparent`} />

        {/* Domain Badge on Image for Vertical */}
        {isVertical && (
          <div className="absolute top-4 left-4">
            <div className="flex items-center space-x-2 px-3 py-1 bg-white/20 backdrop-blur-md border border-white/20 rounded-full text-white">
              <Icon size={12} />
              <span className="text-[10px] font-black uppercase tracking-widest">{domain}</span>
            </div>
          </div>
        )}
      </div>

      {/* Content */}
      <div className={`flex flex-col flex-grow ${isVertical ? 'p-5 md:p-8' : 'p-5 md:p-10 lg:p-10'}`}>
        {!isVertical && (
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <div className="flex items-center space-x-2 px-3 py-1 bg-secondary rounded-full border border-border">
              <Icon size={14} className="text-muted-foreground" />
              <span className="text-xs font-medium text-foreground">{domain}</span>
            </div>
            <span className={`px-2.5 py-1 text-xs font-black uppercase tracking-widest rounded-full border ${typeStyles[type?.toLowerCase()] || typeStyles.online}`}>
              {type || 'Online'}
            </span>
          </div>
        )}

        <h3 className={`${isVertical ? 'text-lg md:text-2xl' : 'text-lg md:text-3xl'} font-bold text-foreground mb-4 leading-tight group-hover:text-blue-500 transition-colors line-clamp-2`}>
          {title}
        </h3>

        {isVertical && (
          <p className="text-sm font-bold text-blue-500 italic mb-4">at 11-Planet Partner</p>
        )}

        <div className="flex flex-wrap gap-2 mb-6">
          {visibleSkills.map((skill, i) => (
            <span key={i} className="px-3 py-1 text-[10px] font-black uppercase tracking-tight bg-secondary/50 text-foreground/70 rounded-lg border border-border/50 transition-colors group-hover:border-blue-500/20">
              {skill}
            </span>
          ))}
          {extraSkillsCount > 0 && (
            <span className="px-3 py-1 text-[10px] font-black uppercase tracking-tight bg-secondary/30 text-muted-foreground rounded-lg border border-border border-dashed">
              +{extraSkillsCount}
            </span>
          )}
        </div>

        {!isVertical && description && (
          <p className={`text-muted-foreground text-sm leading-relaxed mb-6 max-w-4xl transition-all duration-500 ${showFullDescription ? 'line-clamp-none' : 'line-clamp-2'}`}>
            {description}
          </p>
        )}

        <div className={`mt-auto pt-6 border-t border-border/50 flex ${isVertical ? 'flex-row items-center' : 'flex-col sm:flex-row sm:items-center'} justify-between gap-4`}>
          <div className="flex flex-col">
            <div className="flex items-center space-x-2 text-muted-foreground mb-1">
              <Clock size={14} className="opacity-60" />
              <span className="text-xs font-black uppercase tracking-widest">{duration}</span>
            </div>
            <span className="text-sm font-black text-foreground">{stipend}</span>
          </div>

          <Link
            to={`/internships/${id}`}
            className="px-6 py-2.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold rounded-xl shadow-sm hover:shadow transition-all active:scale-95 flex items-center justify-center dark:bg-white dark:hover:bg-gray-100 dark:text-black z-10 relative cursor-pointer whitespace-nowrap"
          >
            View Details
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
