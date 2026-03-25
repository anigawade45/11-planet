// client/src/pages/About.jsx
// Route: /about
// Sections: Hero → Mission+Vision → Values → Meet Our Team CTA → Join Us CTA
// NOTE: Team members are NOT shown here. 
//       "Meet Our Team" button navigates to /team page.

import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Lightbulb, Star, Users,
  ArrowRight, Rocket, ChevronRight,
} from "lucide-react";

import SplitText from "../components/SplitText";
import "../css/about.css";

// ── Variants ──────────────────────────────────────────────────────────────────
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] } },
};

const stagger = {
  hidden: {},
  show:   { transition: { staggerChildren: 0.1 } },
};

// ── Page ──────────────────────────────────────────────────────────────────────
export default function About() {
  return (
    <main className="about-page">

      <div className="about-bg-grid"  aria-hidden="true" />
      <div className="about-blob about-blob--1" aria-hidden="true" />
      <div className="about-blob about-blob--2" aria-hidden="true" />

      {/* ══════════════════════════════════════════
          SECTION 1 — HERO
      ══════════════════════════════════════════ */}
      <section className="about-hero">
        <motion.div
          className="about-hero__inner"
          variants={stagger}
          initial="hidden"
          animate="show"
        >


          <SplitText
            text="About 11-Planet"
            className="about-hero__title"
            delay={60}
            animationFrom={{ opacity: 0, transform: "translate3d(0,40px,0)" }}
            animationTo={{ opacity: 1, transform: "translate3d(0,0,0)" }}
            easing="easeOutCubic"
            threshold={0.2}
            rootMargin="-20px"
          />

          <motion.p variants={fadeUp} className="about-hero__subtitle" style={{ marginBottom: 0 }}>
            Bridging the gap between academic learning and industry demands, shaping the tech leaders of tomorrow.
          </motion.p>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 2 — MISSION + VISION
      ══════════════════════════════════════════ */}
      <section className="about-section about-mv-section">
        <motion.div
          className="about-section__head"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className="about-section__title">What Drives Us</h2>
          <p className="about-section__sub">
            The purpose and direction that guide everything we build.
          </p>
        </motion.div>

        <div className="about-mv__grid">
          <motion.div
            className="about-mv__card"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className="about-mv__card-icon about-mv__card-icon--mission">
              <Rocket size={22} strokeWidth={1.8} />
            </div>
            <h3 className="about-mv__card-title">Our Mission</h3>
            <p className="about-mv__card-text">
              To bridge the gap between academic learning and industry demands by
              providing students with hands-on internships, live projects, and
              mentorship from experienced professionals.
            </p>
            <p className="about-mv__card-text">
              We believe every student deserves access to real-world experience —
              regardless of their background or institution.
            </p>
          </motion.div>

          <motion.div
            className="about-mv__card"
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <div className="about-mv__card-icon about-mv__card-icon--vision">
              <Star size={22} strokeWidth={1.8} />
            </div>
            <h3 className="about-mv__card-title">Our Vision</h3>
            <p className="about-mv__card-text">
              To become India's most trusted platform for student skill
              development — creating a generation of engineers, researchers, and
              innovators who are industry-ready from day one.
            </p>
            <p className="about-mv__card-text">
              We envision 11-Planet as the launchpad where tomorrow's tech
              leaders take their first steps.
            </p>
          </motion.div>
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 3 — VALUES
      ══════════════════════════════════════════ */}
      <section className="about-section about-values">
        <motion.div
          className="about-section__head"
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          <h2 className="about-section__title">Our Values</h2>
          <p className="about-section__sub">
            The principles that guide every decision we make.
          </p>
        </motion.div>

        <div className="about-values__row">
          {[
            {
              icon: Lightbulb,
              title: "Innovation",
              desc: "We push boundaries and embrace emerging technology to solve real-world problems creatively.",
              color: "#fbbf24",
            },
            {
              icon: Star,
              title: "Quality",
              desc: "We hold ourselves to the highest standard — in code, in research, and in the experience we deliver.",
              color: "#4f9cf9",
            },
            {
              icon: Users,
              title: "Community",
              desc: "We grow together. Every student, mentor, and partner is part of the 11-Planet family.",
              color: "#34d399",
            },
          ].map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div
              key={title}
              className="about-values__pillar"
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.48, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              style={{ "--val-color": color }}
            >
              <div
                className="about-values__icon"
                style={{ background: `${color}18`, border: `1.5px solid ${color}35` }}
              >
                <Icon size={24} strokeWidth={1.8} style={{ color }} />
              </div>
              <h3 className="about-values__title">{title}</h3>
              <p className="about-values__desc">{desc}</p>
              <div className="about-values__bar" style={{ background: color }} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 4 — MEET OUR TEAM CTA
          Click here → redirects to /team page
      ══════════════════════════════════════════ */}
      <section className="about-section">
        <motion.div
          className="about-team-cta"
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.52 }}
        >
          <div className="about-team-cta__blob" aria-hidden="true" />

          <div className="about-team-cta__left">
            <p className="about-team-cta__eyebrow">The People</p>
            <h2 className="about-team-cta__title">Meet Our Teams</h2>
            <p className="about-team-cta__sub">
              Six specialised teams — IT Solutions, Hardware & Embedded, Student
              Projects, Research & PhD, Business Solutions, and Cyber Security —
              all united by one mission.
            </p>
          </div>

          <div className="about-team-cta__right">
            {/* Section previews */}
            {[
              { label: "IT Solutions",        tag: "Development", color: "#4f9cf9" },
              { label: "Hardware & Embedded", tag: "Engineering", color: "#f9a84f" },
              { label: "Student Projects",    tag: "Academic",    color: "#a78bfa" },
              { label: "Research & PhD",      tag: "Research",    color: "#fbbf24" },
              { label: "Business Solutions",  tag: "Enterprise",  color: "#34d399" },
              { label: "Cyber Security",      tag: "Security",    color: "#f87171" },
            ].map(({ label, tag, color }) => (
              <div key={label} className="about-team-cta__chip" style={{ "--chip-color": color }}>
                <span className="about-team-cta__chip-dot" style={{ background: color }} />
                <span className="about-team-cta__chip-label">{label}</span>
                <span className="about-team-cta__chip-tag">{tag}</span>
              </div>
            ))}
          </div>

          <Link to="/team" className="about-team-cta__btn">
            Meet Our Teams
            <ArrowRight size={16} strokeWidth={2.5} />
          </Link>
        </motion.div>
      </section>

      {/* ══════════════════════════════════════════
          SECTION 5 — JOIN US CTA BANNER
      ══════════════════════════════════════════ */}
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
            We are always looking for passionate students and professionals
            to join our growing family.
          </p>
          <Link to="/internships" className="about-cta__btn">
            View Open Internships
            <ArrowRight size={16} strokeWidth={2.5} />
          </Link>
        </motion.div>
      </section>

    </main>
  );
}