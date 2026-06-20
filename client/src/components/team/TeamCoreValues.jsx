import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { Rocket, MapPin, Gem } from "lucide-react";
import { stagger, fadeUp } from "../../animations/teamAnimations";

export default function TeamCoreValues() {
  return (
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
  );
}
