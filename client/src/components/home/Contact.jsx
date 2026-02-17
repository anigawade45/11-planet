
import React from "react";
import '@/css/contact.css';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';
import { User, Mail, MessageSquare, FileText, Send } from "lucide-react";
import { Button } from "@/components/ui/button";

import ShinyText from "@/components/ShinyText";

const Contact = () => {
  const contacts = [
    {
      id: 1,
      icon: <FaEnvelope className="text-lg" />,
      label: 'EMAIL',
      value: 'contact@11planets.tech',
      meta: 'We typically respond within 24 hours',
    },
    {
      id: 2,
      icon: <FaPhoneAlt className="text-lg" />,
      label: 'PHONE',
      value: '+1 (555) 123-4567',
      meta: 'Mon - Fri, 9AM - 6PM PST',
    },
    {
      id: 3,
      icon: <FaMapMarkerAlt className="text-lg" />,
      label: 'LOCATION',
      value: 'Silicon Valley, CA',
      meta: 'San Francisco Bay Area',
    },
    {
      id: 4,
      icon: <FaClock className="text-lg" />,
      label: 'BUSINESS HOURS',
      value: 'Monday - Friday',
      meta: '9:00 AM - 6:00 PM PST',
    },
  ];

  return (
    <section className="relative transition-colors duration-500 bg-background py-24 px-6">
      <div className="max-w-[1400px] mx-auto">

        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-afb uppercase tracking-[4px] text-xs font-bold ">GET IN TOUCH</p>
          <h1 className="text-3xl md:text-7xl font-black mb-2 md:mb-4 dark:text-white text-black leading-tight animate-fade-in">
            Let&apos;s Build Together
          </h1>
          <p className="section-subtitle">
            <ShinyText
              text="Ready to start your project? Our team is here to help you succeed"
              disabled={false}
              speed={3}
              className="section-subtitle"
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">

          {/* Left - Info Cards */}
          <div className="md:col-span-4 space-y-6">
            {contacts.map((c) => (
              <div key={c.id} className="flex gap-4 items-start p-6 unified-card shadow-sm hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,224,255,0.1)]">
                <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-dsb-2/20 text-afb">
                  {c.icon}
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                  <div className="font-semibold text-lg mt-1 text-foreground">{c.value}</div>
                  {c.meta && <div className="text-sm text-muted-foreground mt-1">{c.meta}</div>}
                </div>
              </div>
            ))}

            {/* Trusted by Card */}
            <div className="p-6 unified-card hover:scale-[1.03] hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] dark:hover:shadow-[0_20px_50px_rgba(0,224,255,0.1)]">
              <h3 className="text-lg font-semibold mb-2">Trusted by Industry Leaders</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Join hundreds of satisfied clients who have brought their visions to life with our expertise.
              </p>

              <div className="flex items-center gap-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div
                      key={n}
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white ring-2 ring-card"
                      style={{ background: `linear - gradient(135deg,#6c96a2,#39687a)` }}
                    >
                      {n}
                    </div>
                  ))}
                </div>

                <div>
                  <div className="font-bold">500+ Projects</div>
                  <div className="text-sm text-muted-foreground">Successfully delivered</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right - Contact Form (Taller Version) */}
          <div className="md:col-span-8">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="contact-form rounded-2xl p-10 md:p-14 bg-card border border-border/40 shadow-2xl glass-panel min-h-[650px] flex flex-col justify-between"
            >

              <div className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="relative group">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      aria-label="Full name"
                      placeholder="Full Name"
                      className="w-full bg-muted/20 border border-border/40 rounded-xl py-4 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium placeholder:text-muted-foreground text-foreground"
                    />
                  </div>

                  <div className="relative group">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                    <input
                      aria-label="Email address"
                      placeholder="Email Address"
                      className="w-full bg-muted/20 border border-border/40 rounded-xl py-4 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium placeholder:text-muted-foreground text-foreground"
                    />
                  </div>
                </div>

                <div className="relative group">
                  <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <input
                    aria-label="Subject"
                    placeholder="Subject"
                    className="w-full bg-muted/20 border border-border/40 rounded-xl py-4 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium placeholder:text-muted-foreground text-foreground"
                  />
                </div>

                <div className="relative group">
                  <MessageSquare className="absolute left-4 top-5 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <textarea
                    aria-label="Message"
                    placeholder="Tell us about your project..."
                    className="w-full bg-muted/20 border border-border/40 rounded-xl py-4 pl-11 pr-4 focus:outline-none focus:ring-4 focus:ring-primary/10 focus:border-primary/50 transition-all text-base font-medium placeholder:text-muted-foreground h-56 resize-none text-foreground"
                  />
                </div>

              </div>

              <div className="mt-8">
                <Button
                  className="w-full py-6 rounded-xl bg-linear-to-br from-primary via-afb to-bs text-white font-black text-base uppercase tracking-widest shadow-[0_15px_30px_-8px_rgba(108,150,162,0.4)] hover:opacity-90 transition-all active:scale-[0.98]"
                >
                  <span className="flex items-center gap-2">
                    Send Message <Send className="w-4 h-4" />
                  </span>
                </Button>

                <p className="text-xs text-muted-foreground mt-6 text-center font-medium">
                  We respect your privacy. Your information is secure and will never be shared.
                </p>
              </div>

            </form>
          </div>


        </div>
      </div>
    </section>
  );
};

export default Contact;
