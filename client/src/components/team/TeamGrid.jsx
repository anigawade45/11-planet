import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import { stagger, panelAnim } from "../../animations/teamAnimations";
import TeamMemberCard from "./TeamMemberCard";

export default function TeamGrid({ activeTab, gridMembers }) {
  return (
    <motion.section className="team-members-container" layout>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          variants={panelAnim}
          initial="hidden"
          animate="show"
          exit="exit"
        >
          <motion.div variants={stagger} initial="hidden" animate="show" layout>
            <motion.div className="grid-cards" variants={stagger} layout>
              {gridMembers.map((member) => (
                <TeamMemberCard 
                  key={member.id}
                  member={member}
                />
              ))}
            </motion.div>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </motion.section>
  );
}
