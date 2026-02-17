import React from 'react';
import '@/css/Footer.css';
import { FaTwitter, FaLinkedinIn, FaGithub, FaInstagram, FaFacebookF } from 'react-icons/fa';
import { FiMail, FiPhone, FiMapPin } from 'react-icons/fi';
import { IoRocketOutline } from "react-icons/io5";

const Footer = () => {
  return (
    <footer className="bg-[#0f172a] text-gray-300 py-12 font-sans">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {/* Column 1: Logo & About */}
        <div className="space-y-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-lg">
              <IoRocketOutline className="text-white text-2xl" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide">11planets</h2>
              <p className="text-[10px] text-gray-400 uppercase tracking-wider">Innovation & Solutions</p>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-gray-400">
            Transforming ideas into reality through cutting-edge technology solutions for students, researchers, and enterprises.
          </p>
          <div className="flex space-x-3 pt-3">
            {[
              { icon: <FaTwitter />, link: "https://twitter.com", color: "text-[#1DA1F2]" },
              { icon: <FaLinkedinIn />, link: "https://linkedin.com", color: "text-[#0077B5]" },
              { icon: <FaGithub />, link: "https://github.com", color: "text-white" },
              { icon: <FaInstagram />, link: "https://instagram.com", color: "text-[#E1306C]" },
              { icon: <FaFacebookF />, link: "https://facebook.com", color: "text-[#1877F2]" }
            ].map((social, index) => (
              <a
                key={index}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-2 bg-gray-800 rounded-lg hover:bg-gray-700 footer-icon-hover ${social.color}`}
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Quick Links</h3>
          <ul className="space-y-2">
            {['Home', 'About Us', 'Our Team', 'Careers', 'Blog', 'Privacy Policy'].map((link) => (
              <li key={link}>
                <a href="#" className="text-sm text-gray-400 hover:text-white footer-link-hover block w-fit">
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Services */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Services</h3>
          <ul className="space-y-2">
            {['IT Solutions', 'Hardware Solutions', 'Student Projects', 'Research & PhD', 'Business Solutions', 'Consulting'].map((service) => (
              <li key={service}>
                <a href="#" className="text-sm text-gray-400 hover:text-white footer-link-hover block w-fit">
                  {service}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Contact Us */}
        <div>
          <h3 className="text-white font-semibold mb-4 uppercase tracking-wider text-sm">Contact Us</h3>
          <ul className="space-y-4">
            <li className="flex items-start space-x-3 group">
              <FiMail className="mt-1 text-blue-500 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-xs text-gray-500 uppercase">Email</p>
                <a href="mailto:contact@11planets.tech" className="text-sm text-gray-300 hover:text-white transition-colors">
                  contact@11planets.tech
                </a>
              </div>
            </li>
            <li className="flex items-start space-x-3 group">
              <FiPhone className="mt-1 text-blue-500 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-xs text-gray-500 uppercase">Phone</p>
                <a href="tel:+15551234567" className="text-sm text-gray-300 hover:text-white transition-colors">
                  +1 (555) 123-4567
                </a>
              </div>
            </li>
            <li className="flex items-start space-x-3 group">
              <FiMapPin className="mt-1 text-blue-500 group-hover:scale-110 transition-transform" />
              <div>
                <p className="text-xs text-gray-500 uppercase">Location</p>
                <p className="text-sm text-gray-300">
                  Silicon Valley, CA
                </p>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="container mx-auto px-6 mt-12 pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
        <p>&copy; 2026 11planets Innovation & Solutions. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
