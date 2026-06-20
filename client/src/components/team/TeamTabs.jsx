import { motion } from "framer-motion"; // eslint-disable-line no-unused-vars

export default function TeamTabs({ allTabs, activeTab, onTabChange }) {
  return (
    <motion.section 
      className="team-tabs-container"
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
    >
      <div className="team-tabs">
        {allTabs.map((tab) => (
          <button
            key={tab}
            type="button"
            className={`team-tab-btn ${activeTab === tab ? "active" : ""}`}
            onClick={() => onTabChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </motion.section>
  );
}
