import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { Linkedin } from "lucide-react";
import { sectionMeta } from "../../data/team";
import { fadeUp } from "../../animations/teamAnimations";

export default function TeamMemberCard({ member }) {
  const meta = sectionMeta[member.section];
  const tags = member.domain ? member.domain.split("·").map(t => t.trim()) : [];

  return (
    <motion.div 
      key={member.id} 
      variants={fadeUp} 
      className="grid-card" 
      layout
      style={{ "--hover-color": meta.accent }}
    >
      <div 
        className="card-top-glow" 
        style={{ background: `linear-gradient(to bottom, ${meta.accent}25, transparent)` }} 
      />
      <div className="card-image-avatar">
        <img src={member.photo} alt={member.name} loading="lazy" />
      </div>
      <h3 className="card-name">{member.name}</h3>
      <p className="card-role" style={{ color: meta.accent }}>{member.role}</p>
      
      <div className="card-category-pill" style={{ backgroundColor: `${meta.accent}15`, color: meta.accent }}>
        {member.sectionTag}
      </div>
      
      <p className="card-title">{member.bio}</p>
      
      <div className="card-tags">
        {tags.map((tag) => (
          <span key={`${member.id}-${tag}`} className="tag-small" style={{ borderColor: `${meta.accent}40`, background: `${meta.accent}0a` }}>
            {tag}
          </span>
        ))}
      </div>
      
      <div className="card-social">
        {member.linkedin && member.linkedin !== "#" && (
          <a href={member.linkedin} className="social-icon" target="_blank" rel="noopener noreferrer">
            <Linkedin size={16} />
          </a>
        )}
      </div>
    </motion.div>
  );
}
