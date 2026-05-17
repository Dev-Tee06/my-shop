import React from "react";
import { motion } from "framer-motion";
import img1 from "../assets/img1.jpeg";
import img2 from "../assets/img2.jpeg";
import img3 from "../assets/img3.jpeg";
import img4 from "../assets/img4.jpeg";
import img5 from "../assets/img5.jpeg";
import { FaStar } from "react-icons/fa6";

const ProductsData = [
  {
    id: 1,
    img: img3,
    title: "Women Ethnic",
    rating: 5.0,
    color: "Burgundy",
  },
  {
    id: 2,
    img: img2,
    title: "Women Western",
    rating: 4.5,
    color: "Navy Blue",
  },
  {
    id: 3,
    img: img4,
    title: "Goggles",
    rating: 4.7,
    color: "Brown",
  },
  {
    id: 4,
    img: img5,
    title: "Tailored Suit",
    rating: 4.4,
    color: "Black",
  },
  {
    id: 5,
    img: img1,
    title: "TESS T-Shirt",
    rating: 4.5,
    color: "Black",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const Product = () => {
  return (
    <section id="top-rated" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 max-w-2xl mx-auto"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Top Rated Products
          </h2>
          <p className="text-lg text-gray-600 mt-4">
            Discover our best-selling products loved by customers worldwide.
          </p>
        </motion.div>

        {/* Product Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 place-items-center"
        >
          {ProductsData.map((data) => (
            <motion.div
              variants={cardVariants}
              key={data.id}
              className="group bg-white rounded-2xl shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 overflow-hidden w-full max-w-[220px]"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={data.img}
                  alt={data.title}
                  className="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Rating badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                  <FaStar className="text-yellow-400 text-sm" />
                  <span className="text-sm font-semibold">{data.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-1 text-center">
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-orange-500 transition-colors">
                  {data.title}
                </h3>
                <p className="text-sm text-gray-500 font-medium">{data.color}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center mt-14"
        >
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 hover:shadow-orange-500/30 hover:-translate-y-1">
            View All Products
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Product;
