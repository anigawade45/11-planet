import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { HardDrive, ArrowRight, Cpu, Rocket, Wifi, CircuitBoard, Layers, Zap, Box } from "lucide-react";
import StarField from '@/components/shared/StarField';
import ShinyText from '@/components/ShinyText';
import { getServicesByCategory } from '@/features/services/data/servicesData';
import useSEO from '@/hooks/useSEO';

const iconMap = {
  "arduino-projects": Cpu,
  "robotics-projects": Rocket,
  "iot-projects": Wifi,
  "raspberry-pi-projects": CircuitBoard,
  "pcb-design": Layers,
  "automation-projects": Zap,
  "3d-printing": Box
};

export default function HardwareServices() {
  useSEO(
    'Hardware Services',
    'Explore our Mechatronics and Robotics services. We offer Arduino development, low-level Raspberry Pi setups, custom PCB layout design, and 3D printing.'
  );

  const services = getServicesByCategory("hardware");

  return (
    <motion.main
      className="relative min-h-screen bg-background text-foreground overflow-hidden pt-24 pb-20 transition-colors duration-300"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <StarField />

      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-purple-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-[450px] h-[450px] bg-primary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Back Link */}
        <div className="mb-8">
          <Link to="/services" className="text-sm font-bold text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            &larr; Back to all domains
          </Link>
        </div>

        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="mb-4 px-4 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-xs font-black uppercase tracking-widest text-purple-400 flex items-center gap-2">
            <HardDrive className="w-3.5 h-3.5" />
            <span>Domain 2</span>
          </div>

          <h1 className="text-4xl md:text-7xl font-black mb-6 tracking-tight text-foreground dark:text-white leading-tight">
            Hardware Services
          </h1>

          <div className="max-w-2xl mx-auto">
            <p className="section-subtitle">
              <ShinyText
                text="Turn dynamic specifications into custom electrical architectures. We construct telemetry hubs, IoT pipelines, robotics designs, and functional PCB layouts."
                disabled={false}
                speed={3}
                className="section-subtitle"
              />
            </p>
          </div>
        </div>

        {/* Grid List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, i) => {
            const ServiceIcon = iconMap[service.id] || Cpu;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="group relative unified-card p-6 md:p-8 bg-card dark:bg-dsb-2/40 border border-border/30 hover:border-purple-500/80 hover:shadow-lg transition-all duration-300 flex flex-col justify-between min-h-[350px]"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400 mb-6 group-hover:scale-110 transition-transform">
                    <ServiceIcon className="w-6 h-6" />
                  </div>

                  <h3 className="text-xl md:text-2xl font-black tracking-tight mb-2 group-hover:text-purple-400 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-xs md:text-sm text-muted-foreground leading-relaxed mb-6 font-medium">
                    {service.tagline}
                  </p>

                  {/* Render tech tokens */}
                  <div className="flex flex-wrap gap-1.5 mb-8">
                    {service.technologies.slice(0, 4).map((tech, idx) => (
                      <span key={idx} className="px-2.5 py-1 bg-muted/50 border border-border/40 rounded-full text-[10px] font-bold text-muted-foreground">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={service.path}
                  onClick={() => window.scrollTo(0, 0)}
                  className="w-full py-3.5 bg-purple-500/10 hover:bg-purple-500 hover:text-white text-purple-400 font-bold text-center text-sm rounded-xl transition-all flex items-center justify-center gap-2 border border-purple-500/20"
                >
                  View Details <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </motion.main>
  );
}
