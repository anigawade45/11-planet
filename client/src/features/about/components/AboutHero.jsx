import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars
import { lazy, Suspense } from "react";
import { fadeUp, stagger } from "../constants/aboutAnimations";
import ShinyText from '@/components/ShinyText';

// Lazy load SplitText
const SplitText = lazy(() => import("@/components/SplitText"));

export default function AboutHero() {
  return (
    <section className="about-hero">
      <motion.div
        className="about-hero__inner"
        variants={stagger}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={fadeUp} className="about-hero__badge">
          <span>OUR STORY</span>
        </motion.div>

        <Suspense fallback={<h1 className="about-hero__title">The Future of Learning & Innovation</h1>}>
          <SplitText
            text="The Future of Learning & Innovation"
            className="about-hero__title"
            delay={35}
            from={{ opacity: 0, y: 40 }}
            to={{ opacity: 1, y: 0 }}
            textAlign="center"
            threshold={0.1}
            rootMargin="-20px"
          />
        </Suspense>

        <motion.p
          variants={fadeUp}
          className="about-hero__subtitle"
        >
          <ShinyText
            text="We are more than a platform. We are a movement dedicated to empowering the next generation of builders, researchers, and tech pioneers through hands-on industry experience."
            disabled={false}
            speed={3}
            className="about-hero__subtitle-shiny"
          />
        </motion.p>
      </motion.div>
    </section>
  );
}
