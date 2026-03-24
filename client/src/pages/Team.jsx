import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  UserPlus, Users, Github, Linkedin, 
  Rocket, Lightbulb, Gem, Share2, MapPin
} from "lucide-react";
import { team, teamSections, sectionMeta, getTeamBySection } from "../data/team";
import "../css/team.css";

// Floating Avatars
import male1 from "../assets/team/male1.png";
import female2 from "../assets/team/female2.png";
import male3 from "../assets/team/male3.png";
import female4 from "../assets/team/female4.png";
import male5 from "../assets/team/male5.png";

// ── Shared Animation Variants ────────────────────────────────────────────────
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const fadeScale = {
  hidden: { opacity: 0, scale: 0.9 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const panelAnim = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] } },
  exit: { opacity: 0, y: -15, transition: { duration: 0.2 } },
};

export default function Team() {
  const [activeTab, setActiveTab] = useState("ALL");
  const allTabs = ["ALL", ...teamSections];

  const gridMembers = activeTab === "ALL" ? team : getTeamBySection(activeTab);

  return (
    <main className="team-page">
      {/* Background gradients */}
      <div className="team-bg-gradient-top" />
      <div className="team-bg-gradient-bottom" />

      {/* Hero Section */}
      <section className="team-hero">
        <motion.div 
          className="team-hero-content"
          variants={stagger}
          initial="hidden"
          animate="show"
        >
          <motion.p variants={fadeUp} className="team-hero-tag">OUR TEAM</motion.p>
          <motion.h1 variants={fadeUp} className="team-hero-title">
            The Minds Behind<br />11-Planet
          </motion.h1>
          <motion.p variants={fadeUp} className="team-hero-stats">
            150+ students mentored · 8 domains · 1 mission
          </motion.p>
          <motion.div variants={fadeUp} className="team-hero-buttons">
            <button className="btn-primary">
              <UserPlus size={16} /> BECOME A MEMBER
            </button>
            <button className="btn-secondary">
              <Users size={16} /> BECOME A MENTOR
            </button>
          </motion.div>
        </motion.div>
        
        <motion.div 
          className="team-hero-avatars"
          variants={fadeScale}
          initial="hidden"
          animate="show"
        >
          {/* Decorative avatars floating */}
          <motion.div 
            className="floating-avatar a1"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <img src={male1} alt="" />
          </motion.div>
          <motion.div 
            className="floating-avatar a2"
            animate={{ y: [0, 15, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
          >
            <img src={female2} alt="" />
          </motion.div>
          <motion.div 
            className="floating-avatar a3"
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
          >
            <img src={male3} alt="" />
          </motion.div>
          <motion.div 
            className="floating-avatar a4"
            animate={{ y: [0, 12, 0] }}
            transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1.5 }}
          >
            <img src={female4} alt="" />
          </motion.div>
          <motion.div 
            className="floating-avatar a5"
            animate={{ y: [0, -15, 0] }}
            transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 0.2 }}
          >
            <img src={male5} alt="" />
          </motion.div>
        </motion.div>
      </section>

      {/* Tabs */}
      <motion.section 
        className="team-tabs-container"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4 }}
      >
        <div className="team-tabs">
          {allTabs.map((tab) => (
            <button
              key={tab}
              className={`team-tab-btn ${activeTab === tab ? "active" : ""}`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </motion.section>

      {/* Main Content */}
      <motion.section className="team-members-container" layout>
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={panelAnim}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <motion.div variants={stagger} initial="hidden" animate="show" layout>
              <motion.div className="grid-cards" variants={stagger} layout>
                {gridMembers.map((member) => {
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
                        <img src={member.photo} alt={member.name} />
                      </div>
                      <h3 className="card-name">{member.name}</h3>
                      <p className="card-role" style={{ color: meta.accent }}>{member.role}</p>
                      
                      <div className="card-category-pill" style={{ backgroundColor: `${meta.accent}15`, color: meta.accent }}>
                        {member.sectionTag}
                      </div>
                      
                      <p className="card-title">{member.bio}</p>
                      
                      <div className="card-tags">
                        {tags.map((tag) => (
                          <span key={tag} className="tag-small" style={{ borderColor: `${meta.accent}40`, background: `${meta.accent}0a` }}>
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
                })}
              </motion.div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </motion.section>

      {/* Core Values */}
      <motion.section 
        className="core-values-section"
        variants={stagger}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-100px" }}
      >
        <motion.div variants={fadeUp} className="value-item">
          <div className="value-icon"><Rocket size={24} /></div>
          <h4 className="value-title">BUILD FAST</h4>
          <p className="value-desc">We prototype at light speed to stay ahead of the curve.</p>
        </motion.div>
        <motion.div variants={fadeUp} className="value-item">
          <div className="value-icon"><MapPin size={24} /></div>
          <h4 className="value-title">THINK DEEP</h4>
          <p className="value-desc">Every project starts with intense research and first principles.</p>
        </motion.div>
        <motion.div variants={fadeUp} className="value-item">
          <div className="value-icon"><Gem size={24} /></div>
          <h4 className="value-title">UNITED MISSION</h4>
          <p className="value-desc">Collaboration is our strongest fuel for the journey ahead.</p>
        </motion.div>
      </motion.section>

      {/* CTA Section / Footer CTA */}
      <motion.section 
        className="cta-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="cta-container">
          <div className="cta-icon">🚀</div>
          <h2 className="cta-title">Want to Join 11-Planet?</h2>
          <p className="cta-subtitle">We're always looking for ambitious students and experienced<br/>mentors to help us chart new territories in tech.</p>
          <div className="cta-buttons">
            <button className="btn-primary">APPLY AS INTERN</button>
            <button className="btn-secondary">BECOME A MENTOR</button>
          </div>
        </div>
      </motion.section>

    </main>
  );
}