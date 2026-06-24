import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function JoinCTA() {
  return (
    <section className="about-cta">
      <motion.div
        className="about-cta__inner"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.55 }}
      >
        <div className="about-cta__blob" aria-hidden="true" />
        <p className="about-cta__eyebrow">Join 11-Planet</p>
        <h2 className="about-cta__title">Join Our Team</h2>
        <p className="about-cta__sub">
          We are always looking for passionate students and professionals to
          join our growing family.
        </p>
        <Link
          to="/internships"
          className="about-cta__btn"
          aria-label="View open internships at 11-Planet"
        >
          View Open Internships
          <ArrowRight size={16} strokeWidth={2.5} />
        </Link>
      </motion.div>
    </section>
  );
}
