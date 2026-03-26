// client/src/pages/About.jsx
// Route: /about
// Sections: Hero → Mission+Vision → Values → Meet Our Team CTA → Join Us CTA
// Optimized and Modularized version.

import { lazy, Suspense } from "react";
import StarField from "../components/shared/StarField";
import "../css/about.css";

// ── Shared Sections ───────────────────────────────────────────────────────────
const AboutHero = lazy(() => import("../components/about/AboutHero"));
const MissionVision = lazy(() => import("../components/about/MissionVision"));
const ValuesSection = lazy(() => import("../components/about/ValuesSection"));
const TeamCTA = lazy(() => import("../components/about/TeamCTA"));
const JoinCTA = lazy(() => import("../components/about/JoinCTA"));

// ── Page ──────────────────────────────────────────────────────────────────────
export default function About() {
  return (
    <main className="about-page" role="main">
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
    </main>
  );
}
