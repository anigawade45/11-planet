import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { team, teamSections, getTeamBySection } from "../data/team";
import './Team.css';

// Components
import TeamHero from "../components/team/TeamHero";
import TeamTabs from "../components/team/TeamTabs";
import TeamGrid from "../components/team/TeamGrid";
import TeamCoreValues from "../components/team/TeamCoreValues";
import TeamCTA from "../components/team/TeamCTA";

export default function Team() {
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
    <main className="team-page">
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
    </main>
  );
}