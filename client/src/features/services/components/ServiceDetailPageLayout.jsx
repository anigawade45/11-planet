import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Globe,
  Smartphone,
  Palette,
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
  Sparkles,
  ArrowRight,
  Box,
  Film
} from "lucide-react";
import StarField from '@/components/shared/StarField';
import { getServicesByCategory } from '@/features/services/data/servicesData';
import { motion } from "framer-motion";
import useSEO from '@/hooks/useSEO';

import ServiceHero from "./ServiceHero";
import ServiceOverview from "./ServiceOverview";
import ServiceFeatures from "./ServiceFeatures";
import ServiceTechnologies from "./ServiceTechnologies";
import ServicePricing from "./ServicePricing";
import ServiceFAQ from "./ServiceFAQ";
import ServiceCTA from "./ServiceCTA";
import RelatedServices from "./RelatedServices";

// Icon mapping dictionary to render correct Lucide icons dynamically
export const iconMap = {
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

  useSEO(
    service ? `${service.title} — Services` : "Loading Service...",
    service ? `Learn more about our ${service.title} service. Tagline: ${service.tagline || ""}. Category: ${service.category || ""}.` : "Loading service details..."
  );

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

  const handleContactClick = () => {
    // Navigate to the custom service inquiry form with service ID passed
    navigate(`/service-inquiry?service=${service.id}`);
  };

  return (
    <motion.main
      className="relative min-h-screen bg-background text-foreground overflow-hidden pt-20 pb-16 transition-colors duration-300"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <StarField />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

      {/* 1. HERO SECTION */}
      <ServiceHero service={service} handleContactClick={handleContactClick} />

      {/* 2. OVERVIEW SECTION */}
      <ServiceOverview service={service} ServiceIcon={ServiceIcon} />

      {/* 3. FEATURES SECTION */}
      <ServiceFeatures service={service} />

      {/* 4. TECHNOLOGIES SECTION */}
      <ServiceTechnologies service={service} />

      {/* 7. PRICING SECTION */}
      <ServicePricing service={service} handleContactClick={handleContactClick} />

      {/* 8. FAQ SECTION */}
      <ServiceFAQ service={service} />

      {/* 9. CTA SECTION */}
      <ServiceCTA handleContactClick={handleContactClick} />

      {/* 10. RELATED SERVICES SECTION */}
      <RelatedServices service={service} relatedServices={relatedServices} />
    </motion.main>
  );
}
