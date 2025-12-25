import React, { useState } from "react";
import { FaStar, FaTimes } from "react-icons/fa";
import { useCart } from "./CartContext";

import chain1 from "../assets/chain1.jpeg";
import chain2 from "../assets/chain2.jpeg";
import necklace1 from "../assets/necklace1.jpeg";
import necklace2 from "../assets/necklace2.jpeg";
import perfume1 from "../assets/perfume1.jpeg";
import perfume2 from "../assets/perfume2.jpeg";
import perfume3 from "../assets/perfume3.jpeg";
import perfume4 from "../assets/perfume4.jpeg";
import perfume5 from "../assets/perfume5.jpeg";
import perfume6 from "../assets/perfume6.jpeg";
import ring1 from "../assets/ring1.jpeg";
import watch1 from "../assets/watch1.jpeg";
import watch2 from "../assets/watch2.jpeg";
import watch3 from "../assets/watch3.jpeg";
import watch4 from "../assets/watch4.jpeg";

const ProductsData = [
  {
    id: 1,
    img: chain1,
    title: "Luxury Chain",
    rating: 5,
    color: "Ash",
    price: 1000,
    badge: "New",
    aosDelay: "0",
    description: "High-end chain to elevate your style.",
  },
  {
    id: 2,
    img: chain2,
    title: "Luxury Chain",
    rating: 4.5,
    color: "Ash, Black, Gold",
    price: 900,
    badge: "",
    aosDelay: "200",
    description: "Elegant chain available in multiple colors.",
  },
  {
    id: 3,
    img: necklace1,
    title: "Luxury Necklace",
    rating: 4.7,
    color: "Ash",
    price: 1500,
    badge: "Hot",
    aosDelay: "400",
    description: "Beautiful necklace for special occasions.",
  },
  {
    id: 4,
    img: necklace2,
    title: "Luxury Necklace",
    rating: 4.4,
    color: "Gold",
    price: 1800,
    badge: "",
    aosDelay: "600",
    description: "Classic gold necklace to match any outfit.",
  },
  {
    id: 5,
    img: perfume1,
    title: "Chairman",
    rating: 4.5,
    color: "Black",
    price: 1500,
    badge: "",
    aosDelay: "800",
    description: "Signature fragrance with long-lasting scent.",
  },
  {
    id: 6,
    img: perfume2,
    title: "Storm",
    rating: 4.6,
    color: "Gold",
    price: 2500,
    badge: "New",
    aosDelay: "1000",
    description: "Luxury perfume with a strong character.",
  },
  {
    id: 7,
    img: perfume3,
    title: "Riggs",
    rating: 4.8,
    color: "Blue",
    price: 600,
    badge: "",
    aosDelay: "1200",
    description: "Fresh and vibrant scent for daily wear.",
  },
  {
    id: 8,
    img: perfume4,
    title: "OUD",
    rating: 4.6,
    color: "Black",
    price: 800,
    badge: "Hot",
    aosDelay: "1400",
    description: "Exquisite oud fragrance for refined taste.",
  },
  {
    id: 9,
    img: perfume5,
    title: "Element",
    rating: 4.9,
    color: "Black",
    price: 500,
    badge: "",
    aosDelay: "1600",
    description: "Modern fragrance for confident personalities.",
  },
  {
    id: 10,
    img: perfume6,
    title: "GK Men",
    rating: 5,
    color: "Brown",
    price: 2000,
    badge: "",
    aosDelay: "1800",
    description: "Premium scent for formal occasions.",
  },
  {
    id: 11,
    img: ring1,
    title: "Female Knuckle Rings",
    rating: 5,
    color: "Gold",
    price: 1000,
    badge: "New",
    aosDelay: "2000",
    description: "Elegant rings to complement your style.",
  },
  {
    id: 12,
    img: watch1,
    title: "Female Luxury Watch",
    rating: 5,
    color: "Silver",
    price: 3000,
    badge: "",
    aosDelay: "2200",
    description: "Sleek and sophisticated timepiece.",
  },
  {
    id: 13,
    img: watch2,
    title: "Male Luxury Watch",
    rating: 5,
    color: "Silver",
    price: 2000,
    badge: "",
    aosDelay: "2400",
    description: "Classic watch for everyday elegance.",
  },
  {
    id: 14,
    img: watch3,
    title: "Male Luxury Watch",
    rating: 5,
    color: "Silver",
    price: 1000,
    badge: "Hot",
    aosDelay: "2600",
    description: "Timeless luxury watch for men.",
  },
  {
    id: 15,
    img: watch4,
    title: "Male Luxury Watch",
    rating: 5,
    color: "Gold",
    price: 900,
    badge: "",
    aosDelay: "2800",
    description: "Gold finish watch for premium style.",
  },
];

const Accessories = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div id="accessories" className="mt-25 bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1
            data-aos="fade-up"
            className="text-5xl font-extrabold text-orange-500"
          >
            Our Luxury Accessories
          </h1>
          <p data-aos="fade-up" className="mt-4 text-gray-500 text-xl">
            Explore our premium collection of accessories and perfumes curated
            for style and elegance.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {ProductsData.map((product) => (
            <div
              key={product.id}
              data-aos="fade-up"
              data-aos-delay={product.aosDelay}
              className="bg-white rounded-3xl shadow-xl p-4 relative hover:shadow-2xl transition duration-300 group cursor-pointer"
            >
              {/* Badge */}
              {product.badge && (
                <span className="absolute top-3 left-3 bg-gradient-to-r from-orange-400 to-red-500 text-white text-xs font-bold px-2 py-1 rounded-full z-10 shadow">
                  {product.badge}
                </span>
              )}

              {/* Image */}
              <div
                className="flex justify-center"
                onClick={() => setSelectedProduct(product)}
              >
                <img
                  src={product.img}
                  alt={product.title}
                  className="h-[220px] w-[180px] object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Details */}
              <div className="mt-4 text-center">
                <h3 className="text-orange-500 font-bold text-lg">
                  {product.title}
                </h3>
                <p className="text-gray-500 text-sm">{product.color}</p>
                <div className="flex items-center justify-center gap-1 my-2">
                  {[...Array(Math.floor(product.rating))].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-800 font-bold text-lg">
                  ₦{product.price}
                </p>
                <button
                  className="mt-3 bg-gradient-to-r from-orange-500 to-red-500 hover:from-red-500 hover:to-orange-500 text-white py-2 px-6 rounded-full shadow-lg transition duration-300"
                  onClick={() => addToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="flex justify-center mt-16">
          <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-2 px-8 rounded-full shadow-lg hover:from-red-500 hover:to-orange-500 transition duration-300">
            View All Accessories
          </button>
        </div>
      </div>

      {/* Product Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
          <div className="bg-white/90 backdrop-blur-lg rounded-3xl w-11/12 md:w-3/4 lg:w-2/4 p-6 relative shadow-2xl border border-white/20">
            <button
              className="absolute top-4 right-4 text-gray-700 text-2xl hover:text-red-500"
              onClick={() => setSelectedProduct(null)}
            >
              <FaTimes />
            </button>

            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/2 flex justify-center">
                <img
                  src={selectedProduct.img}
                  alt={selectedProduct.title}
                  className="rounded-2xl max-h-[350px] object-cover shadow-lg"
                />
              </div>

              <div className="md:w-1/2 flex flex-col justify-between">
                <div>
                  <h2 className="text-3xl font-extrabold text-orange-500">
                    {selectedProduct.title}
                  </h2>
                  <p className="text-gray-500 my-2">{selectedProduct.color}</p>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(Math.floor(selectedProduct.rating))].map(
                      (_, i) => (
                        <FaStar key={i} className="text-yellow-400" />
                      )
                    )}
                    <span className="ml-2 text-gray-600">
                      {selectedProduct.rating}
                    </span>
                  </div>
                  <p className="text-gray-800 font-bold text-xl mb-4">
                    ₦{selectedProduct.price}
                  </p>
                  <p className="text-gray-600 mb-4">
                    {selectedProduct.description}
                  </p>
                </div>
                <button
                  className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-red-500 hover:to-orange-500 text-white py-2 px-6 rounded-full shadow-lg transition duration-300"
                  onClick={() => {
                    addToCart(selectedProduct);
                    setSelectedProduct(null);
                  }}
                >
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Accessories;
