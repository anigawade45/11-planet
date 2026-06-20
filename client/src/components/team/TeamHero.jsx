import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { UserPlus, Users } from "lucide-react";
import { stagger, fadeUp, fadeScale } from "../../animations/teamAnimations";

// Floating Avatars
import male1 from "../../assets/team/male1.png";
import female2 from "../../assets/team/female2.png";
import male3 from "../../assets/team/male3.png";
import female4 from "../../assets/team/female4.png";
import male5 from "../../assets/team/male5.png";

export default function TeamHero() {
  return (
    <section className="team-hero">
      <motion.div 
        className="team-hero-content"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.p variants={fadeUp} className="team-hero-tag">OUR TEAM</motion.p>
        <motion.h1 variants={fadeUp} className="team-hero-title">
          The Minds Behind 11-Planet
        </motion.h1>
        <motion.p variants={fadeUp} className="team-hero-stats">
          150+ students mentored · 8 domains · 1 mission
        </motion.p>
        <motion.div variants={fadeUp} className="team-hero-buttons">
          <button type="button" className="btn-primary">
            <UserPlus size={16} /> BECOME A MEMBER
          </button>
          <button type="button" className="btn-secondary">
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
          <img src={male1} alt="" loading="lazy" />
        </motion.div>
        <motion.div 
          className="floating-avatar a2"
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
        >
          <img src={female2} alt="" loading="lazy" />
        </motion.div>
        <motion.div 
          className="floating-avatar a3"
          animate={{ y: [0, -8, 0] }}
          transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.5 }}
        >
          <img src={male3} alt="" loading="lazy" />
        </motion.div>
        <motion.div 
          className="floating-avatar a4"
          animate={{ y: [0, 12, 0] }}
          transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1.5 }}
        >
          <img src={female4} alt="" loading="lazy" />
        </motion.div>
        <motion.div 
          className="floating-avatar a5"
          animate={{ y: [0, -15, 0] }}
          transition={{ repeat: Infinity, duration: 5.5, ease: "easeInOut", delay: 0.2 }}
        >
          <img src={male5} alt="" loading="lazy" />
        </motion.div>
      </motion.div>
    </section>
  );
}
