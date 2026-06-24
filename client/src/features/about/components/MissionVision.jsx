import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { Rocket, Target } from "lucide-react";
import { fadeUp, inViewAnimation } from "../constants/aboutAnimations";
import ShinyText from '@/components/ShinyText';

const MISSION_VISION_DATA = [
  {
    id: "mission",
    icon: Rocket,
    title: "The Mission",
    label: "PURPOSE",
    content: "Empowering every student with real-world industry expertise through hands-on internships and live research projects. We bridge the critical gap between theory and practice.",
    color: "#a78bfa",
    accent: "MISSION_01"
  },
  {
    id: "vision",
    icon: Target,
    title: "The Vision",
    label: "HORIZON",
    content: "To build India's most trusted launchpad for technical skills, fostering a generation of innovators who are industry-ready from the moment they step into the workforce.",
    color: "#4f9cf9",
    accent: "VISION_2030"
  }
];

export default function MissionVision() {
  return (
    <section className="about-mv-section">
      <div className="about-mv__inner">
        <motion.div 
          className="about-section__head-compact"
          variants={fadeUp}
          {...inViewAnimation}
        >
          <span className="about-eyebrow">DRIVING FORCE</span>
          <h2 className="about-title-large">Mission & Vision</h2>
          <div className="about-subtitle-slim">
            <ShinyText
              text="The philosophy that drives everything we build at 11-Planet."
              disabled={false}
              speed={3}
            />
          </div>
        </motion.div>

        <div className="about-mv__side-by-side">
          {MISSION_VISION_DATA.map(({ id, icon: Icon, title, label, content, color, accent }, i) => {
            Icon;
            return (
              <motion.div
                key={id}
                className={`about-mv__block about-mv__block--${id}`}
                variants={fadeUp}
                {...inViewAnimation}
                transition={{ delay: i * 0.15 }}
              >
                <div className="about-mv__block-header">
                  <span className="about-mv__block-label">{label}</span>
                  <Icon size={20} strokeWidth={2} style={{ color }} />
                </div>
                
                <h3 className="about-mv__block-title">{title}</h3>
                <p className="about-mv__block-text">{content}</p>
                
                <div className="about-mv__block-footer">
                  <span className="about-mv__block-accent">{accent}</span>
                  <div className="about-mv__block-line" style={{ background: color }} />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
