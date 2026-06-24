// client/src/data/team.js
// 6 Sections matching the "Our Expertise" page:
//   Software Solutions · Hardware & Embedded · Student Projects
//   Research & PhD · Business Solutions · 3D Printing

export const team = [

  // ── 1. SOFTWARE SOLUTIONS ──────────────────────────────────────────────────
  {
    id: 1,
    section: "Software Solutions",
    sectionTag: "Development",
    name: "Aniket Sharma",
    role: "Full Stack Developer",
    domain: "React · Node.js · System Architecture",
    bio: "Builds scalable web platforms that bridge students with real-world tech opportunities.",
    photo: new URL("../assets/team/male1.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/aniket-sharma",
  },
  {
    id: 2,
    section: "Software Solutions",
    sectionTag: "Development",
    name: "Ritesh Kumar",
    role: "Frontend Developer",
    domain: "React · Tailwind CSS · Framer Motion",
    bio: "Transforms complex UI designs into seamless, performant, and accessible React experiences.",
    photo: new URL("../assets/team/male2.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/ritesh-kumar",
  },

  // ── 2. HARDWARE & EMBEDDED ────────────────────────────────────────────────
  {
    id: 3,
    section: "Hardware & Embedded",
    sectionTag: "Engineering",
    name: "Vikram Desai",
    role: "Embedded Systems Engineer",
    domain: "Arduino · Raspberry Pi · RTOS · IoT",
    bio: "Designs low-level firmware and IoT architectures that power intelligent hardware solutions.",
    photo: new URL("../assets/team/male3.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/vikram-desai",
  },
  {
    id: 4,
    section: "Hardware & Embedded",
    sectionTag: "Engineering",
    name: "Neha Patil",
    role: "PCB & Circuit Design Engineer",
    domain: "KiCad · VLSI · Signal Processing",
    bio: "Crafts precise PCB layouts and analog circuits for robust embedded system deployments.",
    photo: new URL("../assets/team/female1.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/neha-patil",
  },

  // ── 3. STUDENT PROJECTS ───────────────────────────────────────────────────
  {
    id: 5,
    section: "Student Projects",
    sectionTag: "Academic",
    name: "Priya Iyer",
    role: "Academic Project Coordinator",
    domain: "Project Management · Mentorship · Agile",
    bio: "Guides student teams from ideation to delivery, turning academic ideas into real products.",
    photo: new URL("../assets/team/female2.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/priya-iyer",
  },
  {
    id: 6,
    section: "Student Projects",
    sectionTag: "Academic",
    name: "Arjun Mehta",
    role: "Intern Project Lead",
    domain: "Python · Data Science · Flask",
    bio: "Champions hands-on learning by leading cross-functional student project cohorts every semester.",
    photo: new URL("../assets/team/male4.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/arjun-mehta",
  },

  // ── 4. RESEARCH & PHD ─────────────────────────────────────────────────────
  {
    id: 7,
    section: "Research & PhD",
    sectionTag: "Research",
    name: "Dr. Meera Joshi",
    role: "Research Head",
    domain: "Machine Learning · NLP · Academic Publishing",
    bio: "Leads the research division, supporting PhD scholars in publishing impactful papers worldwide.",
    photo: new URL("../assets/team/female3.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/dr-meera-joshi",
  },
  {
    id: 8,
    section: "Research & PhD",
    sectionTag: "Research",
    name: "Sahil Nair",
    role: "Research Analyst",
    domain: "Data Analytics · R · Scientific Writing",
    bio: "Synthesises complex research datasets into actionable insights and publication-ready reports.",
    photo: new URL("../assets/team/male5.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/sahil-nair",
  },

  // ── 5. BUSINESS SOLUTIONS ─────────────────────────────────────────────────
  {
    id: 9,
    section: "Business Solutions",
    sectionTag: "Enterprise",
    name: "Kavya Reddy",
    role: "Business Development Manager",
    domain: "B2B Strategy · CRM · Enterprise Sales",
    bio: "Drives enterprise partnerships and crafts scalable business models for 11-Planet's growth.",
    photo: new URL("../assets/team/female4.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/kavya-reddy",
  },
  {
    id: 10,
    section: "Business Solutions",
    sectionTag: "Enterprise",
    name: "Vivek Gupta",
    role: "Operations & Strategy Lead",
    domain: "Operations · Process Optimisation · OKRs",
    bio: "Aligns cross-team operations with strategic goals to ensure efficient and scalable execution.",
    photo: new URL("../assets/team/male6.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/vivek-gupta",
  },

  // ── 6. 3D PRINTING ────────────────────────────────────────────────────────
  {
    id: 11,
    section: "3D Printing",
    sectionTag: "Prototyping",
    name: "Raj Patel",
    role: "Additive Manufacturing Engineer",
    domain: "FDM / SLA · CAD Modeling · Slice Optimisation",
    bio: "Specialises in advanced slice planning and materials engineering for high-tolerance component printing.",
    photo: new URL("../assets/team/male7.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/raj-patel",
  },
  {
    id: 12,
    section: "3D Printing",
    sectionTag: "Prototyping",
    name: "Parvej Khan",
    role: "Rapid Prototyping Lead",
    domain: "SolidWorks · Fusion 360 · Industrial Design",
    bio: "Transforms conceptual models into physical prototypes using state-of-the-art SLA and metal printing technologies.",
    photo: new URL("../assets/team/male8.png", import.meta.url).href,
    linkedin: "https://linkedin.com/in/parvej-khan",
  },
];

// ── Helpers ───────────────────────────────────────────────────────────────────

/** Ordered list of unique section names */
export const teamSections = [...new Set(team.map((m) => m.section))];

/** Per-section metadata: Lucide icon name + accent colour + tag */
export const sectionMeta = {
  "Software Solutions":        { icon: "Code2",       accent: "#4f9cf9", tag: "Development" },
  "Hardware & Embedded": { icon: "Cpu",          accent: "#f9a84f", tag: "Engineering" },
  "Student Projects":    { icon: "BookOpen",     accent: "#a78bfa", tag: "Academic"    },
  "Research & PhD":      { icon: "FlaskConical", accent: "#fbbf24", tag: "Research"    },
  "Business Solutions":  { icon: "Briefcase",    accent: "#34d399", tag: "Enterprise"  },
  "3D Printing":         { icon: "Printer",      accent: "#f87171", tag: "Prototyping" },
};

/** Filter members by section */
export const getTeamBySection = (section) =>
  team.filter((m) => m.section === section);