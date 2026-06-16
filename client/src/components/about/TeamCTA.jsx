import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Users } from "lucide-react";
import { inViewAnimation } from "../../animations/aboutAnimations";

const TEAM_CHIPS = [
  { label: "Software Solutions", tag: "Dev", color: "#4f9cf9" },
  { label: "Hardware & Embedded", tag: "IOT", color: "#f9a84f" },
  { label: "Student Projects", tag: "Edu", color: "#a78bfa" },
  { label: "Research & PhD", tag: "Lab", color: "#fbbf24" },
  { label: "Business Solutions", tag: "Biz", color: "#34d399" },
  { label: "3D Printing", tag: "3D", color: "#f87171" },
];

export default function TeamCTA() {
  return (
    <section className="about-section">
      <motion.div
        className="about-team-cta"
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="about-team-cta__blob" aria-hidden="true" />

        <div className="about-team-cta__left">
          <span className="about-eyebrow">THE EXPERTS</span>
          <h2 className="about-team-cta__title">Meet Our Interdisciplinary Teams</h2>
          <p className="about-team-cta__sub" style={{ opacity: 0.8, lineHeight: 1.8 }}>
            Our strength lies in our diversity. With specialized groups across 
            Software, Hardware, Research, and 3D Printing, we bring a holistic approach 
            to every challenge.
          </p>
          
          <Link
            to="/team"
            className="about-team-cta__btn"
            aria-label="Meet Our Teams at 11-Planet"
          >
            Explore All Teams
            <Users size={18} strokeWidth={2.5} />
          </Link>
        </div>

        <div className="about-team-cta__right">
          {TEAM_CHIPS.map(({ label, tag, color }) => (
            <Link
              key={label}
              to={`/team?filter=${encodeURIComponent(label)}`}
              className="about-team-cta__chip"
              style={{ "--chip-color": color, textDecoration: 'none' }}
              aria-label={`View ${label} team`}
            >
              <span
                className="about-team-cta__chip-dot"
                style={{ background: color }}
              />
              <span className="about-team-cta__chip-label">{label}</span>
              <span className="about-team-cta__chip-tag">{tag}</span>
            </Link>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
