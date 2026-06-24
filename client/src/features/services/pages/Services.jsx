import { motion } from "framer-motion";
import { Monitor, HardDrive, BarChart } from "lucide-react";
import StarField from '@/components/shared/StarField';
import ShinyText from '@/components/ShinyText';
import ServiceCategoryCard from '@/features/services/components/ServiceCategoryCard';
import useSEO from '@/hooks/useSEO';

export default function Services() {
  useSEO(
    'Client Services',
    'Explore 11-Planet\'s professional software, hardware, and marketing solutions. From full-stack web platforms and ML models to PCB layout designs and SEO optimization.'
  );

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
    <motion.main
      className="relative min-h-screen bg-background text-foreground overflow-hidden pt-24 pb-20 transition-colors duration-300"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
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
            className="text-4xl md:text-7xl font-black mb-6 tracking-tight text-foreground dark:text-white leading-tight"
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
          {categories.map((cat, i) => (
            <ServiceCategoryCard key={cat.id} cat={cat} index={i} />
          ))}
        </div>
      </div>
    </motion.main>
  );
}
