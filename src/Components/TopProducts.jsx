import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import shirt1 from "../assets/shirt1.jpeg";
import shoe1 from "../assets/shoe1.jpeg";
import native3 from "../assets/native3.jpeg";
import {
  FaStar,
  FaHeart,
  FaEye,
  FaShoppingCart,
  FaTimes,
} from "react-icons/fa";
import { useCart } from "../Components/CartContext";

const ProductsData = [
  {
    id: 1,
    img: shirt1,
    title: "Casual Wear",
    category: "Fashion",
    price: 18000,
    rating: 4,
    color: "Black",
    description:
      "Premium quality casual wear designed for comfort, durability, and modern lifestyle.",
  },
  {
    id: 2,
    img: shoe1,
    title: "Male Footwear",
    category: "Footwear",
    price: 25000,
    rating: 5,
    color: "Brown",
    description:
      "Stylish and durable footwear made for everyday confidence and comfort.",
  },
  {
    id: 3,
    img: native3,
    title: "Male Native Wear",
    category: "Traditional",
    price: 30000,
    rating: 4,
    color: "Wine",
    description:
      "Modern African native wear with premium tailoring and cultural elegance.",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.2 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const TopProducts = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const formatNaira = (n) => n.toLocaleString("en-NG");

  return (
    <section
      id="top-trending"
      className="py-24 bg-gradient-to-b from-gray-50 to-white"
    >
      <div className="container mx-auto px-6">
        {/* ===== Header ===== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Top Trending Products
          </h2>
          <p className="mt-4 text-lg text-gray-600">
            Hand-picked products our customers love the most.
          </p>
        </motion.div>

        {/* ===== Products Grid ===== */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 place-items-center"
        >
          {ProductsData.map((product) => (
            <motion.div
              variants={cardVariants}
              key={product.id}
              className="group relative w-full max-w-[320px] rounded-2xl bg-white shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden"
            >
              {/* Wishlist */}
              <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow hover:text-red-500 transition-colors z-10">
                <FaHeart />
              </button>

              {/* Image */}
              <div className="relative p-6 flex justify-center bg-gray-50 overflow-hidden">
                <img
                  src={product.img}
                  alt={product.title}
                  className="h-[180px] object-contain group-hover:scale-105 transition-transform duration-500"
                />

                {/* Quick View */}
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-semibold backdrop-blur-sm"
                >
                  <FaEye className="mr-2" /> Quick View
                </button>
              </div>

              {/* Content */}
              <div className="px-6 py-6 text-center">
                <span className="text-xs px-3 py-1 rounded-full bg-orange-100 text-orange-600 font-bold uppercase tracking-wide">
                  {product.category}
                </span>

                <h3 className="mt-4 text-xl font-bold text-gray-800">{product.title}</h3>

                <div className="flex justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < product.rating ? "text-yellow-400" : "text-gray-200"
                      }
                    />
                  ))}
                </div>

                <p className="mt-4 font-extrabold text-xl text-gray-900">
                  ₦{formatNaira(product.price)}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-6 flex items-center justify-center gap-2 w-full bg-gray-900 text-white py-3 rounded-full font-bold transition-all hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30"
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* ===== PRODUCT MODAL ===== */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 sm:px-6">
            {/* Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProduct(null)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />

            {/* Modal Wrapper */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="bg-white rounded-3xl max-w-3xl w-full shadow-2xl relative max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 bg-gray-100 hover:bg-gray-200 p-2.5 rounded-full transition-colors z-10"
              >
                <FaTimes size={18} />
              </button>

              <div className="grid md:grid-cols-2 gap-8 p-6 sm:p-10">
                {/* Image */}
                <div className="flex justify-center items-center bg-gray-50 rounded-2xl p-6">
                  <img
                    src={selectedProduct.img}
                    alt={selectedProduct.title}
                    className="h-[200px] sm:h-[300px] object-contain drop-shadow-xl"
                  />
                </div>

                {/* Details */}
                <div className="flex flex-col justify-center">
                  <div className="self-start">
                    <span className="text-xs px-3 py-1.5 rounded-full bg-orange-100 text-orange-600 font-bold uppercase tracking-wide">
                      {selectedProduct.category}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl sm:text-3xl font-extrabold text-gray-900">
                    {selectedProduct.title}
                  </h3>

                  <div className="flex gap-1 mt-3">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={
                          i < selectedProduct.rating
                            ? "text-yellow-400 text-lg"
                            : "text-gray-200 text-lg"
                        }
                      />
                    ))}
                  </div>

                  <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed">
                    {selectedProduct.description}
                  </p>

                  <p className="mt-6 font-extrabold text-2xl sm:text-3xl text-gray-900">
                    ₦{formatNaira(selectedProduct.price)}
                  </p>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="mt-8 w-full bg-orange-600 text-white py-3.5 sm:py-4 rounded-full font-bold text-lg transition-all hover:bg-orange-700 hover:shadow-xl hover:shadow-orange-500/30 hover:-translate-y-1"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default TopProducts;
