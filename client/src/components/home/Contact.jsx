import React from "react";
import '@/css/contact.css';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaClock, FaPaperPlane } from 'react-icons/fa';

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
          <h2 className="text-4xl md:text-6xl font-bold mt-6 tracking-tight">
            Let&apos;s Build Together
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mt-6 leading-relaxed">
            Ready to start your project? Our team is here to help you succeed
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">

          {/* Left - Info Cards */}
          <div className="md:col-span-4 space-y-6">
            {contacts.map((c) => (
              <div key={c.id} className="flex gap-4 items-start p-6 rounded-2xl bg-card border border-border shadow-sm">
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
            <div className="p-6 rounded-2xl bg-card border border-border">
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
                      style={{ background: `linear-gradient(135deg,#6c96a2,#39687a)` }}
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
              className="contact-form rounded-2xl p-10 md:p-14 bg-card border border-border shadow-2xl glass-panel min-h-[650px] flex flex-col justify-between"
            >

              <div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                  <input
                    aria-label="Full name"
                    placeholder="Full Name"
                    className="w-full bg-input text-foreground rounded-md border border-border px-5 py-5 placeholder:text-muted-foreground transition-colors contact-input"
                  />
                  <input
                    aria-label="Email address"
                    placeholder="Email Address"
                    className="w-full bg-input text-foreground rounded-md border border-border px-5 py-5 placeholder:text-muted-foreground transition-colors contact-input"
                  />
                </div>

                <input
                  aria-label="Subject"
                  placeholder="Subject"
                  className="w-full bg-input text-foreground rounded-md border border-border px-5 py-5 placeholder:text-muted-foreground mb-8 transition-colors contact-input"
                />

                <textarea
                  aria-label="Message"
                  placeholder="Tell us about your project..."
                  className="w-full bg-input text-foreground rounded-md border border-border px-5 py-5 placeholder:text-muted-foreground h-56 resize-none mb-10 transition-colors contact-input"
                />

              </div>

              <div>
                <button
                  type="submit"
                  className="send-btn w-full inline-flex items-center justify-center gap-3 px-6 py-6 font-semibold text-white rounded-lg bg-gradient-to-r from-dsb-1 via-bs to-afb shadow-xl"
                >
                  <FaPaperPlane className="send-icon" />
                  Send Message
                </button>

                <p className="text-xs text-muted-foreground mt-6 text-center">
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
