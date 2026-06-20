import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion"; // eslint-disable-line no-unused-vars
import {
  Globe,
  Smartphone,
  Palette,
  GitBranch,
  Compass,
  Brain,
  Cpu,
  Rocket,
  Wifi,
  CircuitBoard,
  Layers,
  Zap,
  Megaphone,
  Search,
  FileText,
  Award,
  BarChart2,
  Users,
  CheckCircle,
  HelpCircle,
  ArrowRight,
  ChevronDown,
  Sparkles,
  IndianRupee,
  Box,
  Film
} from "lucide-react";
import StarField from "../shared/StarField";
import ShinyText from "../ShinyText";
import { getServicesByCategory } from '@/features/services/data/servicesData';

// Icon mapping dictionary to render correct Lucide icons dynamically
const iconMap = {
  "web-development": Globe,
  "app-development": Smartphone,
  "ui-ux-design": Palette,
  "deep-learning": Brain,
  "ai-application": Cpu,
  "ar-vr": Compass,
  "ml-models": Brain,
  "arduino-projects": Cpu,
  "robotics-projects": Rocket,
  "iot-projects": Wifi,
  "raspberry-pi-projects": CircuitBoard,
  "pcb-design": Layers,
  "automation-projects": Zap,
  "3d-printing": Box,
  "digital-marketing": Megaphone,
  "seo-optimization": Search,
  "content-writing": FileText,
  "branding": Award,
  "business-analysis": BarChart2,
  "consulting": Users,
  "reelographic": Film
};

export default function ServiceDetailPageLayout({ service }) {
  const navigate = useNavigate();
  const [openFaq, setOpenFaq] = useState(null);

  if (!service) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Service Not Found</h2>
          <Link to="/services" className="text-primary hover:underline flex items-center gap-2 justify-center">
            Back to Services <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    );
  }

  const ServiceIcon = iconMap[service.id] || Sparkles;

  // Get related services in the same category
  const relatedServices = getServicesByCategory(service.category)
    .filter((s) => s.id !== service.id)
    .slice(0, 3);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const handleContactClick = () => {
    // Navigate to the custom service inquiry form with service ID passed
    navigate(`/service-inquiry?service=${service.id}`);
  };

  // Variants for staggered fade-in animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="relative min-h-screen bg-background text-foreground overflow-hidden pt-20 pb-16 transition-colors duration-300">
      <StarField />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      {/* 1. HERO SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-12 md:pb-24 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center justify-center max-w-4xl mx-auto"
        >
          {/* Service Category Badge */}
          <motion.div
            variants={itemVariants}
            className="mb-4 sm:mb-6 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full bg-primary/10 border border-primary/20 text-[10px] sm:text-xs font-black uppercase tracking-widest text-primary flex items-center gap-2"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{service.category} Service</span>
          </motion.div>

          {/* Hero Title */}
          <motion.h1
            variants={itemVariants}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black mb-4 sm:mb-6 tracking-tight text-foreground dark:text-white leading-tight"
          >
            {service.title}
          </motion.h1>

          {/* Tagline / Subtitle */}
          <motion.div variants={itemVariants} className="max-w-2xl mx-auto mb-6 sm:mb-10">
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed font-medium">
              <ShinyText
                text={service.tagline}
                disabled={false}
                speed={3.5}
                className="inline-block text-base sm:text-lg md:text-xl"
              />
            </p>
          </motion.div>

          {/* Call To Action Buttons & Pricing Overview */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full"
          >
            <button
              onClick={handleContactClick}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 sm:px-8 sm:py-4 bg-primary text-primary-foreground text-sm sm:text-base font-bold rounded-full shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95 transition-all duration-300 border border-primary/20"
            >
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                const element = document.getElementById("pricing-section");
                element?.scrollIntoView({ behavior: "smooth" });
              }}
              className="w-full sm:w-auto px-6 py-3.5 sm:px-8 sm:py-4 bg-transparent border border-border/60 hover:border-foreground rounded-full text-sm sm:text-base font-bold transition-all duration-300"
            >
              View Pricing Details
            </button>
          </motion.div>
        </motion.div>
      </section>

      {/* 2. OVERVIEW SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                <ServiceIcon className="w-6 h-6" />
              </div>
              <h2 className="text-2xl md:text-4xl font-black tracking-tight">
                Service Overview
              </h2>
            </div>
            <p className="text-base md:text-xl text-foreground/80 dark:text-muted-foreground leading-relaxed">
              {service.overview}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            {/* Visual Overview Info Box (unified-card pattern) */}
            <div className="unified-card p-8 bg-card dark:bg-dsb-2/40 backdrop-blur-md border border-border/30 hover:border-primary/50 transition-colors shadow-lg">
              <h4 className="text-xl font-bold mb-4 tracking-tight">Scope & Operations</h4>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border/10 pb-2">
                  <span className="text-muted-foreground text-sm font-semibold">Category</span>
                  <span className="font-bold text-foreground capitalize">{service.category}</span>
                </div>
                <div className="flex items-center justify-between border-b border-border/10 pb-2">
                  <span className="text-muted-foreground text-sm font-semibold">Delivery Time</span>
                  <span className="font-bold text-foreground">Flexible Sprints</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground text-sm font-semibold">Tech Setup</span>
                  <span className="font-bold text-foreground">Modern / Production-Ready</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. FEATURES SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-2xl md:text-5xl font-black tracking-tight mb-4">
            Key Features & Capabilities
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Explore the core specifications and features that make this service highly effective.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {service.features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="group unified-card p-5 sm:p-6 md:p-8 bg-card dark:bg-dsb-2/30 border border-border/30 hover:border-primary hover:scale-[1.02] hover:shadow-[0_15px_30px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_15px_30px_rgba(0,224,255,0.05)] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4 sm:mb-6 group-hover:scale-110 transition-transform">
                  <CheckCircle className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
                <h3 className="text-base sm:text-lg md:text-xl font-bold mb-2 sm:mb-3 text-foreground transition-colors group-hover:text-primary">
                  {feature.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. TECHNOLOGIES SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20 text-center">
        <div className="mb-12">
          <h2 className="text-2xl md:text-5xl font-black tracking-tight mb-4">
            Tools & Technologies
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            We use modern, stable, and highly-scalable technology configurations to build projects.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto">
          {service.technologies.map((tech, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="px-4 py-2 sm:px-6 sm:py-3 rounded-full bg-card dark:bg-dsb-2/60 border border-border/50 hover:border-primary text-xs sm:text-sm font-bold text-foreground dark:text-gray-200 transition-all shadow-sm flex items-center gap-2"
            >
              <span className="w-2 h-2 rounded-full bg-primary" />
              {tech}
            </motion.span>
          ))}
        </div>
      </section>



      {/* 7. PRICING SECTION PLACEHOLDER */}
      <section id="pricing-section" className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-5xl font-black tracking-tight mb-4">
            Investment Overview
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Transparent pricing frameworks aligned with project scope and specific outcomes.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="unified-card max-w-3xl mx-auto p-6 md:p-12 dark:bg-linear-to-br dark:from-primary/10 dark:to-accent/10 backdrop-blur-md border border-primary/30 flex flex-col md:flex-row items-center justify-between gap-8"
        >
          <div className="space-y-4 text-center md:text-left">
            <div className="flex items-center gap-2 justify-center md:justify-start text-primary">
              <IndianRupee className="w-6 h-6" />
              <span className="font-black uppercase tracking-widest text-sm">Flexible Billing</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-black">Project-Based Pricing</h3>
            <p className="text-sm md:text-base text-muted-foreground max-w-md">
              {service.pricing} Note: Final quotes are calculated during scoping based on database entities, sensor nodes, page counts, or consulting hours.
            </p>
          </div>

          <button
            onClick={handleContactClick}
            className="w-full md:w-auto px-8 py-4 bg-white !text-primary dark:bg-primary dark:!text-primary-foreground font-black rounded-full hover:scale-105 active:scale-95 transition-all duration-300 shadow-md hover:bg-white/90 dark:hover:bg-primary/90 shrink-0 border border-transparent"
          >
            Request Details
          </button>
        </motion.div>
      </section>

      {/* 8. FAQ SECTION */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-4xl font-black tracking-tight mb-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <HelpCircle className="w-8 h-8 text-primary shrink-0" />
            <span>Frequently Asked Questions</span>
          </h2>
        </div>

        <div className="space-y-4">
          {service.faq.map((item, i) => {
            const isOpen = openFaq === i;
            return (
              <div
                key={i}
                className="border border-border/30 rounded-xl overflow-hidden bg-card/35 transition-colors duration-300"
              >
                <button
                  onClick={() => toggleFaq(i)}
                  className="w-full flex items-center justify-between gap-4 p-5 text-left text-base md:text-lg font-bold text-foreground hover:bg-primary/5 transition-colors focus:outline-none"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-muted-foreground shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeInOut" }}
                    >
                      <div className="p-5 border-t border-border/10 text-sm md:text-base text-foreground/80 dark:text-muted-foreground leading-relaxed bg-muted/10">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>

      {/* 9. CTA SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
        <div className="unified-card relative overflow-hidden rounded-[1.5rem] md:rounded-[2.5rem] p-6 md:p-20 bg-linear-to-r from-primary to-accent border-none text-white text-center flex flex-col items-center justify-center">
          {/* Accent lighting effect */}
          <div className="absolute inset-0 bg-radial-gradient(circle_at_center,rgba(255,255,255,0.1),transparent_70%) pointer-events-none" />

          <h2 className="text-3xl md:text-6xl font-black mb-6 tracking-tight relative z-10">
            Ready to Build Your Project?
          </h2>
          <p className="text-base md:text-xl text-white/85 max-w-xl mx-auto mb-10 relative z-10 font-medium">
            Contact us today to coordinate, scope requirements, and kickstart development on a production-ready solution.
          </p>

          <button
            onClick={handleContactClick}
            className="px-10 py-5 bg-white !text-dsb-1 text-base md:text-lg font-black rounded-full shadow-2xl hover:scale-105 active:scale-95 transition-transform duration-300 relative z-10 flex items-center gap-3"
          >
            Get Started <ArrowRight className="w-5 h-5 !text-dsb-1" />
          </button>
        </div>
      </section>

      {/* 10. RELATED SERVICES SECTION */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 md:py-20 border-t border-border/20">
        <div className="mb-12">
          <h2 className="text-2xl md:text-4xl font-black tracking-tight">
            Related Services
          </h2>
          <p className="text-muted-foreground">Other solutions we offer in the {service.category} domain.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedServices.map((related) => {
            const RelatedIcon = iconMap[related.id] || Sparkles;
            return (
              <div
                key={related.id}
                className="group relative bg-card dark:bg-dsb-2/40 border border-border/30 rounded-2xl p-6 transition-all duration-300 hover:border-primary hover:shadow-lg flex flex-col justify-between min-h-[200px]"
              >
                <div>
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary mb-4">
                    <RelatedIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {related.title}
                  </h3>
                  <p className="text-xs text-foreground/70 dark:text-muted-foreground line-clamp-2 leading-relaxed">
                    {related.tagline}
                  </p>
                </div>

                <Link
                  to={related.path}
                  onClick={() => window.scrollTo(0, 0)}
                  className="mt-6 flex items-center gap-1.5 text-sm font-black uppercase text-primary hover:text-primary/80 transition-colors"
                >
                  View Details <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
