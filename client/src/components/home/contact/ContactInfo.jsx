import { motion } from "framer-motion";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt } from 'react-icons/fa';
import { CheckCircle2 } from "lucide-react";

const ContactInfo = ({ itemVariants }) => {
  const contacts = [
    {
      id: 1,
      icon: <FaEnvelope aria-hidden="true" />,
      label: 'Email Us',
      value: 'contact@11planets.tech',
      href: 'mailto:contact@11planets.tech',
      desc: 'Response within 24 hours'
    },
    {
      id: 2,
      icon: <FaPhoneAlt aria-hidden="true" />,
      label: 'Call Us',
      value: '+1 (555) 123-4567',
      href: 'tel:+15551234567',
      desc: 'Mon-Fri, 9AM-6PM PST'
    },
    {
      id: 3,
      icon: <FaMapMarkerAlt aria-hidden="true" />,
      label: 'Visit Us',
      value: 'Silicon Valley, CA',
      desc: 'San Francisco Bay Area'
    }
  ];

  return (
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
              <div aria-hidden="true" className="icon-wrapper-premium group-hover/item:rotate-12 group-hover/item:bg-afb group-hover/item:text-white transition-all duration-500">
                {c.icon}
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-afb mb-0.5">{c.label}</p>
                {c.href ? (
                  <a
                    href={c.href}
                    className="text-lg font-black text-foreground leading-tight hover:text-afb hover:underline transition-all block focus-visible:outline-hidden"
                    aria-label={`${c.label}: ${c.value}`}
                  >
                    {c.value}
                  </a>
                ) : (
                  <p className="text-lg font-black text-foreground leading-tight">{c.value}</p>
                )}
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
  );
};

export default ContactInfo;
