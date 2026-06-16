import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Monitor, HardDrive, BarChart, ArrowRight, ShieldCheck, Cpu, Briefcase } from "lucide-react";
import StarField from "../../components/shared/StarField";
import ShinyText from "../../components/ShinyText";

export default function Services() {
  const navigate = useNavigate();

  const categories = [
    {
      id: "software",
      title: "Software Services",
      tagline: "Custom Web, Mobile, and AI Implementations",
      icon: Monitor,
      color: "from-blue-500/20 to-cyan-500/20 text-cyan-400 border-cyan-500/30",
      accent: "bg-cyan-500",
      description: "We design and develop high-performance digital products matching enterprise standards. From complex cloud-native architectures to smart machine learning models and visual designs, our software solutions are fully optimized, secure, and ready to scale.",
      items: [
        "Web Development",
        "App Development",
        "UI/UX Design",
        "Deep Learning",
        "AI Application",
        "AR/VR",
        "ML Models"
      ],
      path: "/services/software"
    },
    {
      id: "hardware",
      title: "Hardware Services",
      tagline: "Microcontrollers, Electronics, and Smart IoT Telemetry",
      icon: HardDrive,
      color: "from-purple-500/20 to-indigo-500/20 text-indigo-400 border-indigo-500/30",
      accent: "bg-indigo-500",
      description: "Bridge electronic circuitry with the digital cloud. We design professional PCB layouts, write low-level embedded system code, and configure autonomous mobile robots and hardware automation rigs tailored to your specifications.",
      items: [
        "Arduino Projects",
        "Robotics Projects",
        "IoT Integrations",
        "Raspberry Pi setups",
        "PCB Design layouts",
        "Automation Projects",
        "3D Printing"
      ],
      path: "/services/hardware"
    },
    {
      id: "business",
      title: "Business Services",
      tagline: "Organic SEO, Performance Marketing, and consultations",
      icon: BarChart,
      color: "from-emerald-500/20 to-teal-500/20 text-teal-400 border-teal-500/30",
      accent: "bg-teal-500",
      description: "Accelerate your market penetration. We deploy analytics-driven marketing funnels, optimize page rankings on search engines, compose high-converting copies, and provide objective IT consultations to guide systems planning.",
      items: [
        "Digital Marketing",
        "SEO Optimization",
        "Content Copywriting",
        "Corporate Branding",
        "Business Analysis",
        "Strategic Consulting",
        "Reelographic"
      ],
      path: "/services/business"
    }
  ];

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden pt-24 pb-20 transition-colors duration-300">
      <StarField />

      {/* Decorative Orbs */}
      <div className="absolute top-12 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-12 right-1/4 w-[500px] h-[500px] bg-accent/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mb-4 px-4 py-1 rounded-full bg-primary/10 border border-primary/20 text-xs font-black uppercase tracking-widest text-primary"
          >
            <span>What We Do</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-7xl font-black mb-6 tracking-tight text-foreground dark:text-white leading-tight uppercase"
          >
            Our Services
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-2xl mx-auto"
          >
            <p className="section-subtitle">
              <ShinyText
                text="Explore our technical domains. We combine engineering power with modern UI designs to deliver premium, production-ready solutions."
                disabled={false}
                speed={3}
                className="section-subtitle"
              />
            </p>
          </motion.div>
        </div>

        {/* Category List */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {categories.map((cat, i) => {
            const CatIcon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="group relative flex flex-col justify-between p-6 md:p-10 bg-card dark:bg-dsb-2/40 backdrop-blur-md rounded-[2.5rem] border-2 border-border/30 hover:border-primary transition-all duration-500 shadow-sm dark:shadow-none hover:shadow-xl dark:hover:shadow-primary/5"
              >
                <div>
                  {/* Category Header */}
                  <div className="flex items-start justify-between mb-8">
                    <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${cat.color} border flex items-center justify-center`}>
                      <CatIcon className="w-7 h-7" />
                    </div>
                    <span className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
                      Domain {i + 1}
                    </span>
                  </div>

                  <h2 className="text-2xl md:text-3xl font-black mb-2 tracking-tight text-foreground dark:text-white uppercase">
                    {cat.title}
                  </h2>
                  
                  <p className="text-xs md:text-sm font-bold text-primary tracking-wide uppercase mb-6">
                    {cat.tagline}
                  </p>

                  <p className="text-sm md:text-base text-foreground/80 dark:text-muted-foreground leading-relaxed mb-8 font-medium">
                    {cat.description}
                  </p>

                  {/* Sample Service Items list */}
                  <div className="space-y-3 mb-10">
                    <h4 className="text-[10px] font-black tracking-widest text-foreground/60 dark:text-muted-foreground uppercase mb-2">Capabilities</h4>
                    <div className="grid grid-cols-2 gap-2">
                      {cat.items.map((item, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div className={`w-1.5 h-1.5 rounded-full ${cat.accent}`} />
                          <span className="text-xs font-semibold text-foreground/80 dark:text-gray-300">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  to={cat.path}
                  onClick={() => window.scrollTo(0, 0)}
                  className="w-full flex items-center justify-center gap-2 py-4 bg-primary text-primary-foreground font-bold rounded-full transition-transform hover:scale-102 hover:shadow-lg shadow-primary/10 active:scale-98"
                >
                  Explore Domain <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
