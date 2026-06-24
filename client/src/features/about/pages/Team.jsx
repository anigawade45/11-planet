import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { team, teamSections, getTeamBySection } from "@/features/about/data/team";
import useSEO from "@/hooks/useSEO";
import '../css/Team.css';

// Components
import TeamHero from "@/features/about/components/TeamHero";
import TeamTabs from "@/features/about/components/TeamTabs";
import TeamGrid from "@/features/about/components/TeamGrid";
import TeamCoreValues from "@/features/about/components/TeamCoreValues";
import TeamCTA from "@/features/about/components/TeamCTA";

export default function Team() {
  useSEO('Our Team', 'Meet the brilliant minds leading education, development, and research at 11-Planet.');
  
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get("filter") || "ALL";

  const setActiveTab = (tab) => {
    setSearchParams(tab === "ALL" ? {} : { filter: tab });
  };

  const allTabs = useMemo(() => ["ALL", ...teamSections], []);

  const gridMembers = useMemo(() => {
    return activeTab === "ALL" ? team : getTeamBySection(activeTab);
  }, [activeTab]);

  return (
    <motion.main
      id="team-page-container"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="team-page"
      role="main"
    >
      {/* Background gradients */}
      <div className="team-bg-gradient-top" />
      <div className="team-bg-gradient-bottom" />

      {/* Hero Section */}
      <TeamHero />

      {/* Filter Tabs */}
      <TeamTabs
        allTabs={allTabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Members Grid */}
      <TeamGrid
        activeTab={activeTab}
        gridMembers={gridMembers}
      />

      {/* Core Values */}
      <TeamCoreValues />

      {/* CTA Section */}
      <TeamCTA />
    </motion.main>
  );
}
