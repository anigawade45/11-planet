import { motion, useMotionValue, useSpring } from "framer-motion";
import { Cpu, Globe, Zap, Code } from "lucide-react";
import ShinyText from "@/components/ShinyText";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";
import './contact.css';

const Contact = () => {
  // Mouse tracking for interactive glow
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth spring for the mouse position to prevent jerky movement
  const springX = useSpring(mouseX, { stiffness: 500, damping: 50 });
  const springY = useSpring(mouseY, { stiffness: 500, damping: 50 });

  const handleMouseMove = ({ currentTarget, clientX, clientY }) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const containerVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <section className="contact-section py-24 px-6 bg-background relative overflow-hidden" id="contact">
      {/* Background Pattern & Static Glows */}
      <div className="contact-bg-pattern" />
      <div className="contact-corner-glow glow-top-right" />
      <div className="contact-corner-glow glow-bottom-left" />

      {/* Floating Decorative Elements */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-[8%] opacity-[0.08] text-afb"
        >
          <Cpu size={140} />
        </motion.div>
        <motion.div
          animate={{ y: [0, 35, 0], rotate: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-40 right-[12%] opacity-[0.08] text-afb"
        >
          <Globe size={180} />
        </motion.div>
        <motion.div
          animate={{ scale: [1, 1.3, 1], opacity: [0.03, 0.07, 0.03] }}
          transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[35%] right-[6%] text-afb"
        >
          <Zap size={100} />
        </motion.div>
        <motion.div
          animate={{ x: [0, 45, 0], y: [0, 25, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-20 left-[6%] opacity-[0.04] text-afb"
        >
          <Code size={120} />
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 mb-6 rounded-full bg-afb/10 border border-afb/20 text-afb text-xs font-black uppercase tracking-[0.3em]"
          >
            Connect With Us
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-foreground mb-6 tracking-tighter"
          >
            Let's Start a <span className="text-afb">Conversation.</span>
          </motion.h2>
          <div className="max-w-2xl mx-auto">
            <ShinyText
              text="Have a vision? We have the expertise to bring it to life. Reach out and let's explore the possibilities together."
              disabled={false}
              speed={3}
              className="text-lg md:text-xl text-muted-foreground font-medium"
            />
          </div>
        </div>

        {/* Main Interactive Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          onMouseMove={handleMouseMove}
          className="contact-main-container group flex flex-col lg:flex-row overflow-hidden relative cursor-default"
        >
          {/* Spotlight Effect Layer */}
          <motion.div
            className="absolute inset-0 z-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(650px circle at var(--mouse-x, 0px) var(--mouse-y, 0px), color-mix(in srgb, var(--afb), transparent 93%), transparent 80%)`,
              '--mouse-x': springX,
              '--mouse-y': springY
            }}
          />

          {/* Left Side: Contact Info details */}
          <ContactInfo itemVariants={itemVariants} />

          {/* Right Side: Message Submission Form */}
          <ContactForm />
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;