import React from "react";

const Contacts = () => {
  return (
    <section className="bg-[#f0f0f0] py-16 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        {/* Left Content */}
        <div>
          <h2 className="text-3xl font-bold text-orange-500 mb-4">
            Get in Touch
          </h2>
          <p className="text-gray-700 mb-6">
            Have questions about our products or need assistance with your
            order? We’d love to hear from you! Fill out the form and our team
            will get back to you shortly.
          </p>
          <div className="space-y-3">
            <p className="text-gray-800">
              📍 <span className="font-medium">Address:</span> 123 Orange
              Street, Lagos, Nigeria
            </p>
            <p className="text-gray-800">
              📞 <span className="font-medium">Phone:</span> +234 706 115 8745
            </p>
            <p className="text-gray-800">
              📧 <span className="font-medium">Email:</span>{" "}
              support@yourstore.com
            </p>
          </div>
        </div>

        {/* Right Contact Form */}
        <div className="bg-white shadow-lg rounded-2xl p-8 border border-orange-200">
          <form className="space-y-5">
            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Email Address
              </label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-medium mb-1">
                Message
              </label>
              <textarea
                rows="4"
                placeholder="Write your message..."
                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-400"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full bg-orange-500 text-white font-semibold py-3 rounded-xl hover:bg-orange-600 transition"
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
