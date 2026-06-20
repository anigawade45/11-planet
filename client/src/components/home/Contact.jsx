import { useState } from "react";
import './contact.css';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { User, Mail, MessageSquare, FileText, Send, CheckCircle2, Cpu, Globe, Zap, Code } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion"; // eslint-disable-line no-unused-vars
import ShinyText from "@/components/ShinyText";

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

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

  const contacts = [
    {
      id: 1,
      icon: <FaEnvelope />,
      label: 'Email Us',
      value: 'contact@11planets.tech',
      desc: 'Response within 24 hours'
    },
    {
      id: 2,
      icon: <FaPhoneAlt />,
      label: 'Call Us',
      value: '+1 (555) 123-4567',
      desc: 'Mon-Fri, 9AM-6PM PST'
    },
    {
      id: 3,
      icon: <FaMapMarkerAlt />,
      label: 'Visit Us',
      value: 'Silicon Valley, CA',
      desc: 'San Francisco Bay Area'
    }
  ];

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <section className="contact-section py-24 px-6 bg-background relative overflow-hidden" id="contact">
      {/* Background Pattern & Static Glows */}
      <div className="contact-bg-pattern" />
      <div className="contact-corner-glow glow-top-right" />
      <div className="contact-corner-glow glow-bottom-left" />

      {/* Floating Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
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

          {/* Left Side: Contact Info */}
          <div className="contact-info-panel lg:w-2/5 flex flex-col justify-between gap-12 relative z-10">
            <div className="space-y-8">
              <h3 className="text-3xl font-black tracking-tight text-foreground">
                Contact <span className="text-afb">Details</span>
              </h3>
              <div className="space-y-4">
                {contacts.map((c) => (
                  <motion.div
                    key={c.id}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02, x: 8 }}
                    className="info-item-card group/item cursor-pointer"
                  >
                    <div className="icon-wrapper-premium group-hover/item:rotate-12 group-hover/item:bg-afb group-hover/item:text-white transition-all duration-500">
                      {c.icon}
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-afb mb-0.5">{c.label}</p>
                      <p className="text-lg font-black text-foreground leading-tight">{c.value}</p>
                      <p className="text-sm text-muted-foreground font-medium mt-0.5">{c.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div variants={itemVariants} className="trusted-badge-container group/badge">
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="w-12 h-12 rounded-full bg-afb/20 flex items-center justify-center text-afb group-hover/badge:bg-afb group-hover/badge:text-white transition-colors"
              >
                <CheckCircle2 className="w-6 h-6" />
              </motion.div>
              <div>
                <p className="font-black text-foreground leading-tight">Identity Verified</p>
                <p className="text-sm text-muted-foreground font-medium">Enterprise Grade Security</p>
              </div>
            </motion.div>
          </div>

          {/* Right Side: Interactive Form */}
          <div className="p-8 md:p-14 lg:w-3/5 flex flex-col justify-center bg-card/10 relative z-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="premium-input-wrapper">
                  <input required className="premium-input" placeholder="Your Name" />
                  <User size={20} className="input-icon-left" />
                </div>
                <div className="premium-input-wrapper">
                  <input required type="email" className="premium-input" placeholder="Your Email" />
                  <Mail size={20} className="input-icon-left" />
                </div>
              </div>
              <div className="premium-input-wrapper">
                <input required className="premium-input" placeholder="Subject" />
                <FileText size={20} className="input-icon-left" />
              </div>
              <div className="premium-input-wrapper">
                <textarea
                  required
                  className="premium-input min-h-[180px] pt-5"
                  placeholder="Tell us about your project..."
                />
                <MessageSquare size={20} className="input-icon-left" />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isSubmitted}
                className={`btn-premium-solid group flex items-center justify-center gap-3 ${isSubmitted ? 'is-success' : ''}`}
              >
                {isSubmitted ? (
                  <motion.span initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-2">
                    <CheckCircle2 size={24} /> Message Dispatched!
                  </motion.span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                  </>
                )}
              </motion.button>

              <p className="text-center text-xs text-muted-foreground font-semibold uppercase tracking-widest opacity-60">
                End-to-End Encrypted Communication
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;