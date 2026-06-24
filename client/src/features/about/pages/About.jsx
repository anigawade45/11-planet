import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import StarField from "@/components/shared/StarField";
import useSEO from "@/hooks/useSEO";
import '../css/about.css';

// ── Shared Sections ───────────────────────────────────────────────────────────
const AboutHero = lazy(() => import("@/features/about/components/AboutHero"));
const MissionVision = lazy(() => import("@/features/about/components/MissionVision"));
const ValuesSection = lazy(() => import("@/features/about/components/ValuesSection"));
const TeamCTA = lazy(() => import("@/features/about/components/AboutTeamCTA"));
const JoinCTA = lazy(() => import("@/features/about/components/JoinCTA"));

// ── Page ──────────────────────────────────────────────────────────────────────
export default function About() {
  useSEO('Our Story', 'Learn about 11-Planet, our mission, vision, values, and our commitment to hands-on tech education.');

  return (
    <motion.main
      id="about-page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="about-page"
      role="main"
    >
      {/* Background elements */}
      <StarField />

      {/* Main Sections */}
      <Suspense fallback={<div className="about-loading-placeholder" style={{ minHeight: "100vh" }} />}>
        <AboutHero />
        <MissionVision />
        <ValuesSection />
        <TeamCTA />
        <JoinCTA />
      </Suspense>
    </motion.main>
  );
}
