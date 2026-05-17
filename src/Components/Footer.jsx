import React from "react";
import { motion } from "framer-motion";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white overflow-hidden">
      {/* Top Section */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
      >
        {/* Brand Info */}
        <div className="space-y-6 lg:col-span-2">
          <h2 className="text-3xl font-extrabold tracking-wide text-white">TESS<span className="text-orange-500">.</span></h2>
          <p className="text-gray-400 max-w-md leading-relaxed text-lg">
            Your one-stop shop for quality products at affordable prices. We
            make online shopping easy, premium, and reliable.
          </p>
          <div className="flex space-x-4 pt-2">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
              (Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="bg-gray-800 text-gray-300 p-3.5 rounded-full hover:-translate-y-1 hover:bg-orange-600 hover:text-white transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              )
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Quick Links</h3>
          <ul className="space-y-3">
            {["Home", "Shop", "Client Reviews", "Contact"].map((link, i) => (
              <li key={i}>
                <a
                  href={`#${link.toLowerCase().replace(" ", "-")}`}
                  className="text-gray-400 font-medium hover:text-orange-500 transition-colors inline-block"
                >
                  {link}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-6">
          <h3 className="text-xl font-bold text-white">Contact Us</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-start gap-3">
              <span className="text-orange-500 mt-1">📍</span>
              <span className="leading-relaxed">123 Akure, Ondo State, Nigeria</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-orange-500">📞</span>
              <span>+234 706 115 8745</span>
            </li>
            <li className="flex items-center gap-3">
              <span className="text-orange-500">📧</span>
              <span>support@tessstore.com</span>
            </li>
          </ul>
        </div>
      </motion.div>

      {/* Bottom Section */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row justify-between items-center gap-4 text-gray-500 text-sm font-medium">
          <p>© {new Date().getFullYear()} Tess Store. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
