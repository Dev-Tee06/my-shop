import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-orange-500 text-white">
      {/* Top Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand Info */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Tess-Store</h2>
          <p className="text-white/90 mb-4">
            Your one-stop shop for quality products at affordable prices. We
            make online shopping easy and reliable.
          </p>
          <div className="flex space-x-4">
            <a
              href="#"
              className="bg-white text-orange-500 p-2 rounded-full hover:bg-orange-600 hover:text-white transition"
            >
              <FaFacebookF />
            </a>
            <a
              href="#"
              className="bg-white text-orange-500 p-2 rounded-full hover:bg-orange-600 hover:text-white transition"
            >
              <FaTwitter />
            </a>
            <a
              href="#"
              className="bg-white text-orange-500 p-2 rounded-full hover:bg-orange-600 hover:text-white transition"
            >
              <FaInstagram />
            </a>
            <a
              href="#"
              className="bg-white text-orange-500 p-2 rounded-full hover:bg-orange-600 hover:text-white transition"
            >
              <FaLinkedinIn />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="font-bold">
                Home
              </a>
            </li>
            <li>
              <a href="#" className="font-bold">
                Shop
              </a>
            </li>
            <li>
              <a href="#client-reviews" className="font-bold">
                Client-Reviews
              </a>
            </li>
            <li>
              <a href="#" className="font-bold">
                Contact
              </a>
            </li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Contact Us</h3>
          <ul className="space-y-2 text-white/90">
            <li>📍 123 Orange Street, Lagos, Nigeria</li>
            <li>📞 +234 706 115 8745</li>
            <li>📧 support@yourstore.com</li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/30 py-4 text-center text-white/80">
        <p>© {new Date().getFullYear()} Tess Store. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
