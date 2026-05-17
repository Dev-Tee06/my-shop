import React from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contacts = () => {
  return (
    <section className="bg-gradient-to-b from-gray-50 to-gray-100 py-24 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="space-y-8"
        >
          <div className="space-y-4">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              Get in Touch
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed max-w-md">
              Have questions about our products or need assistance with your
              order? Fill out the form and our team will respond promptly.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-xl" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-lg">Our Location</h4>
                <p className="text-gray-600 mt-1">123 Akure, Ondo State, Nigeria</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                <FaPhoneAlt className="text-xl" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-lg">Phone Number</h4>
                <p className="text-gray-600 mt-1">+234 706 115 8745</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center shrink-0">
                <FaEnvelope className="text-xl" />
              </div>
              <div>
                <h4 className="font-extrabold text-gray-900 text-lg">Email Address</h4>
                <p className="text-gray-600 mt-1">support@tessstore.com</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="bg-white shadow-[0_10px_40px_rgba(0,0,0,0.08)] rounded-[2rem] p-8 sm:p-12 border border-gray-100"
        >
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="John Doe"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200 transition-all font-medium"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="john@example.com"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200 transition-all font-medium"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="How can we help you?"
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-5 py-3.5 focus:outline-none focus:border-orange-500 focus:bg-white focus:ring-2 focus:ring-orange-200 transition-all font-medium resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gray-900 text-white font-extrabold py-4 rounded-xl hover:bg-orange-600 transition-colors shadow-lg hover:shadow-orange-500/30 text-lg"
            >
              Send Message
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default Contacts;
