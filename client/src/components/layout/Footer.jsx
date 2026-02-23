import React from 'react';
import '@/css/Footer.css';
import { FaTwitter, FaLinkedinIn, FaGithub, FaInstagram } from 'react-icons/fa';
import { FiMail, FiMapPin, FiArrowRight } from 'react-icons/fi';
import { Button } from "@/components/ui/button";
import { Rocket } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="relative bg-[#0B0B0F] border-t border-white/5 pt-16 pb-8 font-sans overflow-hidden">
      
      {/* Ambient Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary/5 rounded-full blur-[100px] -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-purple-500/5 rounded-full blur-[100px] translate-y-1/2"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">

          {/* Brand Column */}
          <div className="lg:col-span-4 flex flex-col items-center space-y-6">
            <div className="flex items-center gap-3 group cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-dsb-2 to-bs flex items-center justify-center shadow-lg shadow-neon-cyan/20 group-hover:scale-110 transition-all duration-500">
                <Rocket className="text-neon-cyan w-5 h-5" />
              </div>
              <div className="flex flex-col items-center">
                <span className="font-bold tracking-tight text-xl leading-none text-white">
                  11-planets
                </span>
                <span className="text-[10px] font-bold tracking-widest text-gray-400 uppercase leading-none mt-1">
                  Innovation & Solutions
                </span>
              </div>
            </div>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Empowering the next generation of innovators. We provide the infrastructure, mentorship, and resources for students and enterprises to transform ideas into reality.
            </p>

            <div className="flex gap-3">
              {[
                { icon: <FaTwitter />, link: "#", color: "hover:bg-[#1DA1F2]" },
                { icon: <FaLinkedinIn />, link: "#", color: "hover:bg-[#0077B5]" },
                { icon: <FaGithub />, link: "#", color: "hover:bg-gray-700" },
                { icon: <FaInstagram />, link: "#", color: "hover:bg-[#E1306C]" }
              ].map((social, index) => (
                <a
                  key={index}
                  href={social.link}
                  className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300 ${social.color}`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Company & Services - Centered */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="grid grid-cols-2 gap-16 text-center">

              {/* Company */}
              <div className="flex flex-col items-center">
                <h3 className="font-bold text-white mb-6">Company</h3>
                <ul className="space-y-4">
                  {[
                    { label: 'About Us', href: '#about' },
                    { label: 'Our Team', href: '#team' },
                    { label: 'Careers', href: '#careers' },
                    { label: 'Internships', href: '#internships' },
                    { label: 'Contact', href: '#contact' }
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-primary transition-colors text-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Services */}
              <div className="flex flex-col items-center">
                <h3 className="font-bold text-white mb-6">Services</h3>
                <ul className="space-y-4">
                  {[
                    { label: 'Student Projects', href: '#student' },
                    { label: 'IT Solutions', href: '#it-services' },
                    { label: 'Hardware Support', href: '#hardware-services' },
                    { label: 'Business Growth', href: '#business-services' }
                  ].map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="text-gray-400 hover:text-primary transition-colors text-sm"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>

          {/* Stay Updated - Centered */}
          <div className="lg:col-span-4 flex flex-col items-center">
            <h3 className="font-bold text-white mb-6">Stay Updated</h3>

            <p className="text-gray-400 text-sm mb-4">
              Subscribe to news & updates.
            </p>

            <div className="flex gap-2 w-full max-w-sm justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-primary/50 w-full"
              />
              <Button size="icon" className="shrink-0 rounded-lg">
                <FiArrowRight />
              </Button>
            </div>

            <div className="mt-8 space-y-3 flex flex-col items-center">
              <a
                href="mailto:contact@11planets.tech"
                className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors text-sm"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FiMail size={14} />
                </div>
                contact@11planets.tech
              </a>

              <a
                href="#"
                className="flex items-center gap-3 text-gray-400 hover:text-primary transition-colors text-sm"
              >
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <FiMapPin size={14} />
                </div>
                Silicon Valley, CA
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-center items-center gap-4 text-xs text-gray-500 text-center">
          <p>&copy; {new Date().getFullYear()} 11planets. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;