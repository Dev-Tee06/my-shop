import React from "react";
import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const reviewsData = [
  {
    id: 1,
    name: "Sarah L.",
    review:
      "I absolutely love shopping here! The website is so easy to navigate, and my order arrived earlier than expected. Great quality too!",
    rating: 5,
  },
  {
    id: 2,
    name: "James A.",
    review:
      "The checkout process was smooth, and I got real-time updates on my delivery. Definitely my new go-to online store.",
    rating: 5,
  },
  {
    id: 3,
    name: "Cynthia O.",
    review:
      "Excellent customer service! I had a question about sizing, and they responded quickly. The product fits perfectly.",
    rating: 5,
  },
  {
    id: 4,
    name: "Michael T.",
    review:
      "Trendy products at affordable prices. I’ve recommended this store to my friends, and they all love it.",
    rating: 4,
  },
  {
    id: 5,
    name: "Fatima K.",
    review:
      "Superb quality for the price. I’ve bought twice already, and both times the experience was amazing.",
    rating: 5,
  },
  {
    id: 6,
    name: "Tope",
    review:
      "Superb quality for the price. I’ve bought twice already, and both times the experience was amazing.",
    rating: 5,
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const ClientReviews = () => {
  return (
    <section
      id="client-reviews"
      className="py-24 bg-gradient-to-b from-orange-50/50 to-white"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Loved by Our Customers
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Trusted by hundreds of happy shoppers across the country.
          </p>
        </motion.div>

        {/* Reviews Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {reviewsData.map((review) => (
            <motion.div
              variants={itemVariants}
              key={review.id}
              className="relative bg-white border border-gray-100 rounded-3xl p-8 shadow-[0_4px_20px_rgba(0,0,0,0.03)] hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
            >
              {/* Rating Badge */}
              <div className="absolute top-6 right-6 bg-orange-100 text-orange-600 text-xs font-extrabold px-3 py-1.5 rounded-full uppercase tracking-wider">
                {review.rating}.0 ★
              </div>

              {/* Avatar */}
              <div className="flex items-center gap-4 mb-6">
                <div className="h-14 w-14 rounded-full bg-orange-500 text-white font-bold flex items-center justify-center text-xl shadow-md">
                  {review.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-extrabold text-lg text-gray-900">{review.name}</h4>
                  <div className="flex gap-1 mt-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <FaStar key={i} className="text-yellow-400 text-sm" />
                    ))}
                  </div>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-gray-600 leading-relaxed font-medium">
                “{review.review}”
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ClientReviews;
