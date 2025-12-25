import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contacts = () => {
  return (
    <section className="bg-gradient-to-b from-gray-100 to-gray-50 py-20 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div data-aos="fade-right" className="space-y-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-orange-500">
            Get in Touch
          </h2>
          <p className="text-gray-700 text-lg">
            Have questions about our products or need assistance with your
            order? Fill out the form and our team will respond promptly.
          </p>

          <div className="space-y-4">
            <p className="flex items-center gap-3 text-gray-800 font-medium">
              <FaMapMarkerAlt className="text-orange-500 text-lg" />
              123 Orange Street, Lagos, Nigeria
            </p>
            <p className="flex items-center gap-3 text-gray-800 font-medium">
              <FaPhoneAlt className="text-orange-500 text-lg" />
              +234 706 115 8745
            </p>
            <p className="flex items-center gap-3 text-gray-800 font-medium">
              <FaEnvelope className="text-orange-500 text-lg" />
              support@yourstore.com
            </p>
          </div>
        </div>

        {/* Right Contact Form */}
        <div
          data-aos="fade-left"
          className="bg-white/80 backdrop-blur-md shadow-2xl rounded-3xl p-10 border border-orange-200"
        >
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm transition"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                Message
              </label>
              <textarea
                rows="5"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-2xl px-5 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400 shadow-sm transition"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-3 rounded-2xl shadow-lg hover:from-red-500 hover:to-orange-500 transition duration-300"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contacts;
