import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars

export default function TeamCTA() {
  return (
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
        <p className="cta-subtitle">We're always looking for ambitious students and experienced mentors to help us chart new territories in tech.</p>
        <div className="cta-buttons">
          <button type="button" className="btn-primary">APPLY AS INTERN</button>
          <button type="button" className="btn-secondary">BECOME A MENTOR</button>
        </div>
      </div>
    </motion.section>
  );
}
