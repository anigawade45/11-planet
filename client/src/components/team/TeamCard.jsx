// client/src/components/team/TeamCard.jsx
//
// Path layout:
//   this file  →  src/components/team/TeamCard.jsx
//   data       →  src/data/team.js          (go up 2 levels: ../../data/team)
//   css        →  src/css/teamCard.css      (go up 2 levels: ../../css/teamCard.css)

import { motion } from "framer-motion";
import { ExternalLink, MapPin } from "lucide-react";
import { sectionMeta } from "../../data/team";
import "../../css/teamCard.css";

// ── Stagger variant — exported so Team.jsx parent grid can use it ─────────────
export const cardItem = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.25, 0.46, 0.45, 0.94] },
  },
};

// ── Component ─────────────────────────────────────────────────────────────────
export default function TeamCard({
  name,
  role,
  domain,
  bio,
  photo,
  linkedin,
  section,
  sectionTag,
}) {
  const hasLinkedin = linkedin && linkedin !== "#";
  const meta   = sectionMeta[section] ?? { accent: "#7c3aed" };
  const accent = meta.accent;

  return (
    <motion.article
      className="tc-card"
      style={{ "--accent": accent }}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.48, ease: [0.25, 0.46, 0.45, 0.94] }}
      whileHover={{
        y: -6,
        boxShadow: `0 0 0 1.5px ${accent}55, 0 16px 40px rgba(0,0,0,0.45), 0 0 32px ${accent}22`,
        transition: { duration: 0.22, ease: "easeOut" },
      }}
    >
      {/* Top accent bar */}
      <div className="tc-accent-bar" style={{ background: accent }} />

      {/* Section tag pill */}
      <span
        className="tc-section-tag"
        style={{
          color: accent,
          borderColor: `${accent}44`,
          background: `${accent}14`,
        }}
      >
        {sectionTag ?? section}
      </span>

      {/* Photo with glow ring */}
      <div
        className="tc-photo-wrap"
        style={{
          boxShadow: `0 0 0 2px #0d1f35, 0 0 0 4px ${accent}, 0 4px 20px ${accent}55`,
        }}
      >
        <img
          src={photo}
          alt={`${name} photo`}
          className="tc-photo"
          onError={(e) => {
            e.currentTarget.src = `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}&backgroundColor=1e3a5f&fontFamily=Arial`;
          }}
        />
      </div>

      {/* Name · Role · Domain */}
      <div className="tc-info">
        <h3 className="tc-name">{name}</h3>
        <p className="tc-role" style={{ color: accent }}>{role}</p>
        <p className="tc-domain">
          <MapPin size={11} strokeWidth={2} />
          {domain}
        </p>
      </div>

      {/* Divider */}
      <div
        className="tc-divider"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}, transparent)`,
        }}
      />

      {/* Bio */}
      <p className="tc-bio">{bio}</p>

      {/* LinkedIn */}
      {hasLinkedin ? (
        <a
          href={linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className="tc-linkedin"
          style={{ "--btn-accent": accent }}
          aria-label={`${name} LinkedIn profile`}
        >
          <ExternalLink size={12} strokeWidth={2.5} />
          View LinkedIn
        </a>
      ) : (
        <span className="tc-linkedin-placeholder">Profile coming soon</span>
      )}
    </motion.article>
  );
}