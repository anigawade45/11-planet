export const dummyCourses = [
  {
    _id: "crs1001",
    title: "Full Stack Web Development Masterclass",
    tagline: "Learn to build modern web applications from scratch.",
    domain: "IT",
    level: "Beginner",
    price: 4999,
    duration: "6 Months",
    posterUrl: "https://via.placeholder.com/150",
    description: "This comprehensive course takes you from zero to hero in web development. You will learn HTML, CSS, JavaScript, React, Node.js, Express, and MongoDB. By the end, you'll have built multiple real-world projects, including a full e-commerce application.",
    learnings: ["Frontend with React", "Backend with Node.js", "Database using MongoDB", "Authentication & Security"],
    syllabus: [
      { week: 1, title: "Introduction to Web & HTML/CSS", topics: ["How the web works", "Semantic HTML", "CSS Flexbox & Grid"] },
      { week: 2, title: "JavaScript Fundamentals", topics: ["Variables & Data Types", "Functions & Scope", "DOM Manipulation"] }
    ],
    instructor: {
      name: "Atharva Patil",
      title: "Senior Full Stack Engineer",
      bio: "10+ years of experience building scalable web apps.",
      photoUrl: null
    },
    enrolled: 1250,
    status: "Published",
    createdAt: "2026-03-01T10:00:00Z"
  },
  {
    _id: "crs1002",
    title: "Advanced UI/UX Design System",
    tagline: "Master Figma and design systems for enterprise scale.",
    domain: "Design",
    level: "Advanced",
    price: 0, // Free
    duration: "2 Months",
    posterUrl: "https://via.placeholder.com/150",
    description: "A deep dive into creating robust design systems in Figma. This course goes beyond basic wireframing to teach you about design tokens, component variants, auto-layout mastery, and handing off designs seamlessly to developers.",
    learnings: ["Figma Auto Layout", "Design Tokens", "Developer Handoff", "Prototyping"],
    syllabus: [
      { week: 1, title: "Design Tokens & Variables", topics: ["Understanding Tokens", "Figma Variables setup"] },
      { week: 2, title: "Advanced Auto Layout", topics: ["Responsive components", "Complex nesting"] }
    ],
    instructor: {
      name: "Sonal Verma",
      title: "Lead Product Designer",
      bio: "Designed products used by millions globally.",
      photoUrl: null
    },
    enrolled: 840,
    status: "Draft",
    createdAt: "2026-03-10T08:30:00Z"
  }
];
