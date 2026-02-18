import React from "react";
import '@/css/contact.css';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock } from 'react-icons/fa';
import { User, Mail, MessageSquare, FileText, Send, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";
import ShinyText from "@/components/ShinyText";

const Contact = () => {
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

  return (
    <section className="relative transition-colors duration-500 bg-background py-24 px-6 overflow-hidden" id="contact">
      <div className="contact-corner-glow glow-top-right" />
      <div className="contact-corner-glow glow-bottom-left" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header Section */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-foreground mb-6 tracking-tighter"
          >
            Let's Start a Conversation.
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

        {/* Main High-Contrast Container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="contact-main-container flex flex-col lg:flex-row overflow-hidden"
        >
          {/* Left Side: Contact Info */}
          <div className="contact-info-panel lg:w-2/5 flex flex-col justify-between gap-12">
            <div className="space-y-8">
              <h3 className="text-3xl font-black tracking-tight text-foreground">
                Contact Details
              </h3>
              <div className="space-y-4">
                {contacts.map((c) => (
                  <motion.div key={c.id} variants={itemVariants} className="info-item-card group">
                    <div className="icon-wrapper-premium">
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

            {/* Trusted Badge Placeholder */}
            <motion.div variants={itemVariants} className="trusted-badge-container">
              <div className="w-12 h-12 rounded-full bg-afb/20 flex items-center justify-center text-afb">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <p className="font-black text-foreground leading-tight">Trusted Partner</p>
                <p className="text-sm text-muted-foreground font-medium">Delivering excellence since 2018</p>
              </div>
            </motion.div>
          </div>

          {/* Right Side: High-Contrast Form */}
          <div className="p-8 md:p-14 lg:w-3/5 flex flex-col justify-center bg-card/10">
            <form onSubmit={(e) => e.preventDefault()} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="premium-input-wrapper">
                  <input className="premium-input" placeholder="Your Name" />
                  <User size={20} className="input-icon-left" />
                </div>
                <div className="premium-input-wrapper">
                  <input className="premium-input" placeholder="Your Email" />
                  <Mail size={20} className="input-icon-left" />
                </div>
              </div>
              <div className="premium-input-wrapper">
                <input className="premium-input" placeholder="Subject" />
                <FileText size={20} className="input-icon-left" />
              </div>
              <div className="premium-input-wrapper">
                <textarea
                  className="premium-input min-h-[180px] pt-5"
                  placeholder="Tell us about your project..."
                />
                <MessageSquare size={20} className="input-icon-left" />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                className="btn-premium-solid group flex items-center justify-center gap-3"
              >
                <span>Send Message</span>
                <Send size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </motion.button>

              <p className="text-center text-xs text-muted-foreground font-semibold uppercase tracking-widest opacity-60">
                Data privacy is our top priority.
              </p>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;