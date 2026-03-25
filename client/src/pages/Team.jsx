import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { team, teamSections, getTeamBySection } from "../data/team";
import "../css/team.css";

// Components
import TeamHero from "../components/team/TeamHero";
import TeamTabs from "../components/team/TeamTabs";
import TeamGrid from "../components/team/TeamGrid";
import TeamCoreValues from "../components/team/TeamCoreValues";
import TeamCTA from "../components/team/TeamCTA";

export default function Team() {
  const [searchParams] = useSearchParams();
  const filter = searchParams.get("filter");
  const [activeTab, setActiveTab] = useState(filter || "ALL");

  useEffect(() => {
    if (filter) {
      setActiveTab(filter);
    }
  }, [filter]);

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