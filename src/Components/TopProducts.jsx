import React, { useState } from "react";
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

const TopProducts = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  const formatNaira = (n) => n.toLocaleString("en-NG");

  return (
    <section
      id="top-trending"
      className="py-24 bg-gradient-to-b from-gray-100 to-white"
    >
      <div className="container mx-auto px-6">
        {/* ===== Header ===== */}
        <div className="text-center max-w-2xl mx-auto mb-20">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900">
            Top Trending Products
          </h2>
          <p className="mt-5 text-lg text-gray-500">
            Hand-picked products our customers love the most.
          </p>
        </div>

        {/* ===== Products Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-12 place-items-center">
          {ProductsData.map((product) => (
            <div
              key={product.id}
              className="group relative w-full max-w-[320px]
              rounded-3xl bg-white shadow-xl hover:shadow-2xl transition overflow-hidden"
            >
              {/* Wishlist */}
              <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow">
                <FaHeart />
              </button>

              {/* Image */}
              <div className="relative p-6 flex justify-center">
                <img
                  src={product.img}
                  alt={product.title}
                  className="h-[180px] object-contain group-hover:scale-110 transition"
                />

                {/* Quick View */}
                <button
                  onClick={() => setSelectedProduct(product)}
                  className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition
                  flex items-center justify-center text-white font-semibold"
                >
                  <FaEye className="mr-2" /> Quick View
                </button>
              </div>

              {/* Content */}
              <div className="px-6 pb-6 text-center">
                <span className="text-xs px-3 py-1 rounded-full bg-orange-100 text-orange-600 font-semibold">
                  {product.category}
                </span>

                <h3 className="mt-3 text-xl font-bold">{product.title}</h3>

                <div className="flex justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < product.rating ? "text-yellow-400" : "text-gray-300"
                      }
                    />
                  ))}
                </div>

                <p className="mt-3 font-bold text-lg">
                  ₦{formatNaira(product.price)}
                </p>

                <button
                  onClick={() => addToCart(product)}
                  className="mt-5 flex items-center justify-center gap-2 w-full
                  bg-orange-500 text-white py-2 rounded-full font-semibold hover:bg-orange-600"
                >
                  <FaShoppingCart /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ===== PRODUCT MODAL ===== */}
      {/* ===== PRODUCT MODAL ===== */}
      {selectedProduct && (
        <>
          {/* Overlay */}
          <div
            onClick={() => setSelectedProduct(null)}
            className="fixed inset-0 bg-black/60 z-40"
          />

          {/* Modal Wrapper */}
          <div className="fixed inset-0 z-50 flex items-center justify-center px-3 sm:px-4">
            <div
              className="bg-white rounded-2xl sm:rounded-3xl 
        max-w-2xl w-full shadow-2xl relative
        max-h-[90vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedProduct(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 
          text-gray-600 bg-gray-100 p-2 rounded-full"
              >
                <FaTimes size={18} />
              </button>

              <div className="grid md:grid-cols-2 gap-4 sm:gap-6 p-4 sm:p-6">
                {/* Image */}
                <div className="flex justify-center items-center">
                  <img
                    src={selectedProduct.img}
                    alt={selectedProduct.title}
                    className="h-[180px] sm:h-[250px] object-contain"
                  />
                </div>

                {/* Details */}
                <div>
                  <span
                    className="text-xs sm:text-sm px-3 py-1 rounded-full 
              bg-orange-100 text-orange-600 font-semibold"
                  >
                    {selectedProduct.category}
                  </span>

                  <h3 className="mt-3 sm:mt-4 text-xl sm:text-2xl font-bold">
                    {selectedProduct.title}
                  </h3>

                  <div className="flex gap-1 mt-2">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={
                          i < selectedProduct.rating
                            ? "text-yellow-400"
                            : "text-gray-300"
                        }
                      />
                    ))}
                  </div>

                  <p className="mt-3 sm:mt-4 text-sm sm:text-base text-gray-600">
                    {selectedProduct.description}
                  </p>

                  <p className="mt-3 sm:mt-4 font-bold text-lg sm:text-xl">
                    ₦{formatNaira(selectedProduct.price)}
                  </p>

                  <button
                    onClick={() => {
                      addToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                    className="mt-5 sm:mt-6 w-full bg-orange-500 text-white 
              py-2.5 sm:py-3 rounded-full font-semibold hover:bg-orange-600"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
};

export default TopProducts;
