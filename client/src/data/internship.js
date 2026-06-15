// ─────────────────────────────────────────────────────────────────
//  11-Planet — Internships Static Data
//  Single source of truth until the server API is ready.
//
//  CONSUMERS:
//    Hero.jsx          → id, role, company, type, duration, stipend,
//                        badge, accentColor, icon, featured
//    InternshipCard    → id, role, company, domain, type, duration,
//                        stipend, skills, badge, accentColor, poster
//    InternshipDetail  → all fields
//    FilterBar         → domain, type, duration
//    OrbitInternships  → id, role, type, accentColor, icon, featured
//    Admin Panel       → all fields (Raj)
//
//  MIGRATION:
//    When the backend is ready, replace this import:
//      import { internships } from '@/data/internships'
//    with an API call:
//      const internships = await api.get('/internships')
//    The shape stays identical — no component changes needed.
// ─────────────────────────────────────────────────────────────────

export const internships = [
    {
        // ── Identity ────────────────────────────────────────────────
        id: "int-001",           // Unique ID → used as URL param /internships/int-001
        role: "Full Stack Developer Intern",
        company: "11-Planet Tech",

        // ── Classification ──────────────────────────────────────────
        domain: "Software",               // FilterBar dropdown value
        type: "online",           // "online" | "offline" | "hybrid"
        duration: "3 Months",         // FilterBar dropdown value

        // ── Display ─────────────────────────────────────────────────
        stipend: "₹5,000/mo",        // "Unpaid" if no stipend
        badge: "new",              // "new" | "hot" | "closing"
        accentColor: "#00E0FF",          // Per-card theme color (cyan)
        icon: "💻",               // Domain emoji — used in orbit + hero slider
        poster: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&h=400&fit=crop",
        skills: ["React", "Node.js", "MongoDB", "REST APIs", "Tailwind"],

        // ── Timeline ────────────────────────────────────────────────
        deadline: "2025-04-30",       // ISO date — card turns red if within 7 days
        postedAt: "2025-03-10",       // ISO date — used for "newest first" sort
        maxStudents: 20,                 // Shown in detail page + admin panel

        // ── Detail page content ─────────────────────────────────────
        description:
            "Build and deploy production-grade full-stack web applications alongside 11-Planet engineers. " +
            "You will work on real client projects from day one, learning modern DevOps practices, " +
            "clean code principles, and agile methodologies in a fast-paced remote environment.",

        requirements: [
            "Basic knowledge of HTML, CSS, and JavaScript",
            "Familiarity with React fundamentals (components, props, state)",
            "Understanding of REST API concepts",
            "Git version control basics",
            "Ability to commit 4+ hours daily",
        ],

        whatYouLearn: [
            "Build and deploy a full-stack MERN application",
            "Integrate third-party APIs and payment gateways",
            "Write unit and integration tests using Jest",
            "Set up CI/CD pipelines with GitHub Actions",
            "Apply clean architecture and SOLID principles",
        ],

        mentor: {
            name: "Aniket Sharma",
            title: "Lead Engineer, 11-Planet Tech",
            photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&face",
        },

        featured: true,   // Appears in Hero orbit + homepage slider
    },

    {
        id: "int-002",
        role: "Machine Learning Research Intern",
        company: "11-Planet AI Lab",
        domain: "Research",
        type: "hybrid",
        duration: "6 Months",
        stipend: "₹8,000/mo",
        badge: "hot",
        accentColor: "#a78bfa",           // Violet
        icon: "🧠",
        poster: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=600&h=400&fit=crop",
        skills: ["Python", "TensorFlow", "PyTorch", "NumPy", "Scikit-learn"],
        deadline: "2025-04-15",
        postedAt: "2025-03-08",
        maxStudents: 10,
        description:
            "Work directly with our AI research team on published and in-progress machine learning projects. " +
            "You will implement, test, and benchmark state-of-the-art models while contributing to " +
            "research papers and internal tooling. This is a research-first internship — perfect for " +
            "students pursuing a Masters or PhD in AI.",

        requirements: [
            "Strong Python programming skills",
            "Solid understanding of linear algebra and probability",
            "Experience with at least one deep learning framework",
            "Ability to read and understand academic research papers",
        ],

        whatYouLearn: [
            "Implement research papers from scratch in PyTorch",
            "Design and run controlled ML experiments with MLflow tracking",
            "Contribute to an open-source AI project",
            "Write and co-author an internal technical report",
            "Optimise model inference for production deployment",
        ],

        mentor: {
            name: "Dr. Priya Menon",
            title: "Research Lead, 11-Planet AI Lab",
            photo: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
        },

        featured: true,
    },

    {
        id: "int-003",
        role: "IoT Hardware Engineering Intern",
        company: "11-Planet Hardware",
        domain: "Hardware",
        type: "offline",
        duration: "2 Months",
        stipend: "₹4,000/mo",
        badge: "closing",
        accentColor: "#34d399",           // Emerald
        icon: "🔧",
        poster: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&h=400&fit=crop",
        skills: ["Arduino", "Raspberry Pi", "C++", "PCB Design", "MQTT"],
        deadline: "2025-03-28",        // Within 7 days → red deadline badge
        postedAt: "2025-03-01",
        maxStudents: 8,
        description:
            "Get hands-on experience designing and prototyping IoT devices at our Pune hardware lab. " +
            "You will solder, debug, and deploy embedded systems for real-world automation clients. " +
            "This is an offline internship — you must be able to commute to our lab daily.",

        requirements: [
            "Basic knowledge of electronics (resistors, capacitors, microcontrollers)",
            "Experience with Arduino or Raspberry Pi projects",
            "Comfort with reading circuit schematics",
            "Ability to work on-site in Pune",
        ],

        whatYouLearn: [
            "Design and fabricate a PCB from scratch using KiCad",
            "Program STM32 microcontrollers in embedded C",
            "Set up MQTT broker for IoT device communication",
            "Integrate sensor data into a real-time dashboard",
        ],

        mentor: {
            name: "Rajesh Patil",
            title: "Hardware Lead, 11-Planet Hardware",
            photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
        },

        featured: true,
    },

    {
        id: "int-004",
        role: "UI/UX Design Intern",
        company: "11-Planet Design Studio",
        domain: "Design",
        type: "online",
        duration: "3 Months",
        stipend: "₹3,500/mo",
        badge: "new",
        accentColor: "#f472b6",           // Pink
        icon: "🎨",
        poster: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
        skills: ["Figma", "Prototyping", "User Research", "Design Systems", "Framer"],
        deadline: "2025-05-10",
        postedAt: "2025-03-12",
        maxStudents: 15,
        description:
            "Shape the visual identity and user experience of 11-Planet's products. You will create " +
            "wireframes, high-fidelity mockups, and interactive prototypes while collaborating closely " +
            "with our frontend developers. Deliverables become part of the live platform.",

        requirements: [
            "Proficiency in Figma or equivalent design tool",
            "Portfolio demonstrating UI/UX projects (academic or personal)",
            "Understanding of basic design principles (typography, colour, spacing)",
            "Ability to give and receive design critique constructively",
        ],

        whatYouLearn: [
            "Build and maintain a production-level design system in Figma",
            "Conduct usability testing with real users and iterate",
            "Hand off designs to developers using Figma Dev Mode",
            "Create motion design specs for Framer Motion animations",
        ],

        mentor: {
            name: "Sneha Kulkarni",
            title: "Lead Designer, 11-Planet Design Studio",
            photo: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
        },

        featured: false,
    },

    {
        id: "int-005",
        role: "Business Analyst Intern",
        company: "11-Planet Ventures",
        domain: "Business",
        type: "hybrid",
        duration: "4 Months",
        stipend: "₹6,000/mo",
        badge: "hot",
        accentColor: "#fb923c",           // Orange
        icon: "📊",
        poster: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
        skills: ["Excel", "Power BI", "SQL", "Market Research", "Presentations"],
        deadline: "2025-05-01",
        postedAt: "2025-03-05",
        maxStudents: 12,
        description:
            "Support 11-Planet's strategy team with data-driven insights, market analysis, and " +
            "competitive benchmarking. You will own and present at least two analytical reports " +
            "to the leadership team during the internship period.",

        requirements: [
            "Strong Excel and data analysis skills",
            "Ability to synthesise information from multiple sources",
            "Clear written and verbal communication in English",
            "Basic understanding of business KPIs and metrics",
        ],

        whatYouLearn: [
            "Build interactive Power BI dashboards for live business data",
            "Write SQL queries to extract and analyse database records",
            "Conduct a full competitive analysis report end-to-end",
            "Present findings to stakeholders and defend recommendations",
        ],

        mentor: {
            name: "Vikram Desai",
            title: "Strategy Head, 11-Planet Ventures",
            photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
        },

        featured: false,
    },

    {
        id: "int-006",
        role: "Cybersecurity Intern",
        company: "11-Planet Security",
        domain: "Software",
        type: "online",
        duration: "3 Months",
        stipend: "₹7,000/mo",
        badge: "new",
        accentColor: "#60a5fa",           // Blue
        icon: "🛡️",
        poster: "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&h=400&fit=crop",
        skills: ["Linux", "Wireshark", "Burp Suite", "Python", "Network Security"],
        deadline: "2025-04-25",
        postedAt: "2025-03-14",
        maxStudents: 10,
        description:
            "Join 11-Planet's security team and learn offensive and defensive security techniques " +
            "in a legal, controlled lab environment. You will perform penetration testing exercises, " +
            "write vulnerability reports, and propose mitigations for simulated real-world systems.",

        requirements: [
            "Comfortable working in a Linux terminal environment",
            "Basic networking knowledge (TCP/IP, DNS, HTTP)",
            "Curiosity and problem-solving mindset",
            "No prior security experience required — eagerness to learn is enough",
        ],

        whatYouLearn: [
            "Perform web application penetration testing using OWASP methodology",
            "Capture and analyse network traffic with Wireshark",
            "Write a professional CVE-style vulnerability report",
            "Set up and harden a Linux server from scratch",
        ],

        mentor: {
            name: "Arjun Nair",
            title: "Security Engineer, 11-Planet Security",
            photo: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=200&h=200&fit=crop",
        },

        featured: true,
    },

    {
        id: "int-007",
        role: "Data Science Intern",
        company: "11-Planet Analytics",
        domain: "Research",
        type: "online",
        duration: "6 Months",
        stipend: "₹6,500/mo",
        badge: "new",
        accentColor: "#818cf8",           // Indigo
        icon: "📈",
        poster: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
        skills: ["Python", "Pandas", "Matplotlib", "SQL", "Jupyter"],
        deadline: "2025-05-20",
        postedAt: "2025-03-15",
        maxStudents: 15,
        description:
            "Work with 11-Planet's analytics team to clean, explore, and model real business datasets. " +
            "You will build end-to-end data pipelines and present your findings to product and engineering " +
            "teams who will act on your insights.",

        requirements: [
            "Python programming (Pandas, NumPy basics)",
            "Understanding of statistics (mean, variance, distributions)",
            "Experience with Jupyter Notebooks",
            "Ability to communicate findings to non-technical audiences",
        ],

        whatYouLearn: [
            "Build automated ETL pipelines with Python and SQL",
            "Create publication-quality visualisations with Matplotlib and Seaborn",
            "Train and evaluate regression and classification models",
            "Deploy a simple ML model as a REST API using FastAPI",
        ],

        mentor: {
            name: "Meera Joshi",
            title: "Data Lead, 11-Planet Analytics",
            photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=200&h=200&fit=crop",
        },

        featured: false,
    },

    {
        id: "int-008",
        role: "Mobile App Development Intern",
        company: "11-Planet Mobile",
        domain: "Software",
        type: "online",
        duration: "3 Months",
        stipend: "₹4,500/mo",
        badge: "hot",
        accentColor: "#4ade80",           // Green
        icon: "📱",
        poster: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=600&h=400&fit=crop",
        skills: ["React Native", "Expo", "JavaScript", "Firebase", "REST APIs"],
        deadline: "2025-04-20",
        postedAt: "2025-03-11",
        maxStudents: 18,
        description:
            "Build cross-platform mobile applications for 11-Planet's student-facing products using " +
            "React Native and Expo. You will ship a real feature to the App Store and Play Store " +
            "during this internship.",

        requirements: [
            "Basic React knowledge (components, hooks)",
            "A computer capable of running Android Studio or Xcode simulator",
            "Interest in mobile UX patterns and platform guidelines",
        ],

        whatYouLearn: [
            "Build and publish a React Native app to both app stores",
            "Integrate push notifications using Firebase Cloud Messaging",
            "Implement offline-first data sync with AsyncStorage",
            "Write E2E tests using Detox",
        ],

        mentor: {
            name: "Rahul Verma",
            title: "Mobile Lead, 11-Planet Mobile",
            photo: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=200&h=200&fit=crop",
        },

        featured: false,
    },
]

// ─── Helper exports — used by FilterBar ───────────────────────────

// All unique domains — drives the domain dropdown
export const INTERNSHIP_DOMAINS = [
    ...new Set(internships.map(i => i.domain))
]
// → ["Software", "Research", "Hardware", "Design", "Business"]

// All unique durations — drives the duration dropdown
export const INTERNSHIP_DURATIONS = [
    ...new Set(internships.map(i => i.duration))
].sort()
// → ["2 Months", "3 Months", "4 Months", "6 Months"]

// All types — drives type toggle buttons
export const INTERNSHIP_TYPES = ["online", "offline", "hybrid"]

// Featured only — used by Hero slider + OrbitInternships
export const featuredInternships = internships.filter(i => i.featured)
// → int-001, int-002, int-003, int-006  (4 items)

// Online featured — inner orbit ring (Aniket's orbit)
export const onlineInternships = internships.filter(i => i.type === "online" && i.featured)

// Offline featured — outer orbit ring
export const offlineInternships = internships.filter(i => i.type !== "online" && i.featured)
