import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { Lightbulb, Star, Users } from "lucide-react";
import { fadeUp, inViewAnimation } from "../../animations/aboutAnimations";

const VALUES_DATA = [
  {
    icon: Lightbulb,
    title: "Relentless Innovation",
    desc: "We don't settle for 'good enough'. We push boundaries, embracing emerging tech to solve real-world problems creatively.",
    color: "#fbbf24",
    num: "01"
  },
  {
    icon: Star,
    title: "Uncompromising Quality",
    desc: "From code to research, we hold ourselves to the highest global standards. Excellence is our only metric.",
    color: "#3b82f6",
    num: "02"
  },
  {
    icon: Users,
    title: "Inclusive Community",
    desc: "Collaboration is our superpower. Every student, mentor, and partner is part of the 11-Planet family.",
    color: "#34d399",
    num: "03"
  },
];

export default function ValuesSection() {
  return (
    <section className="about-section about-values">
      <motion.div
        className="about-section__head"
        variants={fadeUp}
        {...inViewAnimation}
      >
        <span className="about-eyebrow">OUR CORE</span>
        <h2 className="about-title-large">The Values We Live By</h2>
        <p className="about-section__sub">
          The non-negotiable principles that guide every decision and every piece of code we write.
        </p>
      </motion.div>

      <div className="about-values__grid">
        {VALUES_DATA.map((value, i) => (
          <motion.div
            key={value.title}
            className="about-values__card"
            variants={fadeUp}
            {...inViewAnimation}
            transition={{ delay: i * 0.1 }}
            style={{ "--val-color": value.color }}
          >
            <div className="about-values__card-bg-gradient" />
            
            <div className="about-values__card-header">
              <span className="about-values__card-num">{value.num}</span>
              <div className="about-values__card-icon">
                <value.icon size={22} strokeWidth={2} style={{ color: value.color }} />
              </div>
            </div>

            <h3 className="about-values__card-title">{value.title}</h3>
            <p className="about-values__card-desc">{value.desc}</p>
            
            <div className="about-values__card-indicator" style={{ background: value.color }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
