import { useState } from "react";
import { motion } from "framer-motion";
import { User, Mail, MessageSquare, FileText, Send, CheckCircle2 } from "lucide-react";

const ContactForm = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <div className="p-8 md:p-14 lg:w-3/5 flex flex-col justify-center bg-card/10 relative z-10">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="premium-input-wrapper">
            <label htmlFor="contact-name" className="sr-only">Your Name</label>
            <input id="contact-name" required className="premium-input" placeholder="Your Name" />
            <User size={20} className="input-icon-left" aria-hidden="true" />
          </div>
          <div className="premium-input-wrapper">
            <label htmlFor="contact-email" className="sr-only">Your Email</label>
            <input id="contact-email" required type="email" className="premium-input" placeholder="Your Email" />
            <Mail size={20} className="input-icon-left" aria-hidden="true" />
          </div>
        </div>
        <div className="premium-input-wrapper">
          <label htmlFor="contact-subject" className="sr-only">Subject</label>
          <input id="contact-subject" required className="premium-input" placeholder="Subject" />
          <FileText size={20} className="input-icon-left" aria-hidden="true" />
        </div>
        <div className="premium-input-wrapper">
          <label htmlFor="contact-message" className="sr-only">Message</label>
          <textarea
            id="contact-message"
            required
            className="premium-input min-h-[180px] pt-5"
            placeholder="Tell us about your project..."
          />
          <MessageSquare size={20} className="input-icon-left" aria-hidden="true" />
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
  );
};

export default ContactForm;
