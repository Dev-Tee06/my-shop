import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-orange-500 to-red-500 text-white">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Brand Info */}
        <div className="space-y-4">
          <h2 className="text-3xl font-extrabold tracking-wide">TESS-STORE</h2>
          <p className="text-white/90">
            Your one-stop shop for quality products at affordable prices. We
            make online shopping easy and reliable.
          </p>
          <div className="flex space-x-4 mt-2">
            {[FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn].map(
              (Icon, idx) => (
                <a
                  key={idx}
                  href="#"
                  className="bg-white text-orange-500 p-3 rounded-full shadow-lg hover:scale-110 hover:bg-orange-600 hover:text-white transition transform duration-300"
                >
                  <Icon />
                </a>
              )
            )}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a
                href="#"
                className="font-medium hover:text-white/90 transition"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-medium hover:text-white/90 transition"
              >
                Shop
              </a>
            </li>
            <li>
              <a
                href="#client-reviews"
                className="font-medium hover:text-white/90 transition"
              >
                Client Reviews
              </a>
            </li>
            <li>
              <a
                href="#"
                className="font-medium hover:text-white/90 transition"
              >
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-2xl font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-white/90">
            <li className="flex items-center gap-2">
              📍 123 Akure, Ondo State, Nigeria
            </li>
            <li className="flex items-center gap-2">📞 +234 706 115 8745</li>
            <li className="flex items-center gap-2">
              📧 support@Tess-store.com
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/30 py-5 text-center text-white/80 text-sm">
        <p>© {new Date().getFullYear()} Tess Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
