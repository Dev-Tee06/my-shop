import React, { useState } from "react";
import { FaStar, FaTimes } from "react-icons/fa";
import { useCart } from "./CartContext";

import women1 from "../assets/women1.jpeg";
import women2 from "../assets/women2.jpeg";
import women3 from "../assets/women3.jpeg";
import women4 from "../assets/women4.jpeg";
import women5 from "../assets/women5.jpeg";
import women6 from "../assets/women6.jpeg";
import women7 from "../assets/women7.jpeg";
import img3 from "../assets/img3.jpeg";
import shoe1 from "../assets/shoe1.jpeg";
import bag from "../assets/bag.jpeg";

const ProductsData = [
  {
    id: 1,
    img: women1,
    title: "Women Native",
    rating: 5,
    color: "Green",
    price: 1000,
    description: "Elegant traditional attire perfect for any occasion.",
    badge: "New",
    aosDelay: "0",
  },
  {
    id: 2,
    img: women2,
    title: "Fancy Gown",
    rating: 4.5,
    color: "Navy Blue",
    price: 2200,
    description: "Glamorous evening gown with a luxurious finish.",
    badge: "Hot",
    aosDelay: "200",
  },
  {
    id: 3,
    img: women3,
    title: "Designer Suit",
    rating: 4.7,
    color: "Ash",
    price: 1500,
    description: "Stylish suit designed for formal events.",
    badge: "",
    aosDelay: "400",
  },
  {
    id: 4,
    img: women4,
    title: "Designers Heels",
    rating: 4.4,
    color: "Black",
    price: 1800,
    description: "Chic heels to elevate any outfit.",
    badge: "Hot",
    aosDelay: "600",
  },
  {
    id: 5,
    img: women5,
    title: "Office Heels",
    rating: 4.5,
    color: "Cream",
    price: 1500,
    description: "Comfortable heels suitable for work.",
    badge: "",
    aosDelay: "800",
  },
  {
    id: 6,
    img: women6,
    title: "Fancy Heels",
    rating: 4.6,
    color: "Red",
    price: 2500,
    description: "Bold statement heels for special occasions.",
    badge: "New",
    aosDelay: "1000",
  },
  {
    id: 7,
    img: women7,
    title: "Ankara Palazzo",
    rating: 4.8,
    color: "Red",
    price: 600,
    description: "Vibrant Ankara pants with stylish cut.",
    badge: "",
    aosDelay: "1200",
  },
  {
    id: 8,
    img: img3,
    title: "Fancy Tops",
    rating: 4.6,
    color: "Red",
    price: 800,
    description: "Trendy tops for everyday fashion.",
    badge: "",
    aosDelay: "1400",
  },
  {
    id: 9,
    img: shoe1,
    title: "Female Docs",
    rating: 4.9,
    color: "Black",
    price: 500,
    description: "Durable and stylish footwear.",
    badge: "Hot",
    aosDelay: "1600",
  },
  {
    id: 10,
    img: bag,
    title: "Designer Bag",
    rating: 5,
    color: "Brown",
    price: 2000,
    description: "Premium quality bag for all occasions.",
    badge: "New",
    aosDelay: "1800",
  },
];

const WomenWears = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div className="mt-25 bg-gradient-to-b from-gray-50 to-gray-100 py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1
            className="text-5xl font-extrabold text-orange-500"
            data-aos="fade-up"
          >
            Our Classy Women Wears
          </h1>
          <p className="mt-4 text-gray-500 text-xl" data-aos="fade-up">
            Explore our collection of exclusive women wear that combines style,
            comfort, and elegance.
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {ProductsData.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-3xl shadow-xl p-4 relative hover:shadow-2xl transition duration-300 group cursor-pointer"
              data-aos="fade-up"
              data-aos-delay={product.aosDelay}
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
                  className="h-[200px] w-[180px] object-cover rounded-2xl transition-transform duration-300 group-hover:scale-105"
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
                  ${product.price}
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
            View All Products
          </button>
        </div>
      </div>

      {/* Quick View Modal */}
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
              {/* Image */}
              <div className="md:w-1/2 flex justify-center">
                <img
                  src={selectedProduct.img}
                  alt={selectedProduct.title}
                  className="rounded-2xl max-h-[350px] object-cover shadow-lg"
                />
              </div>

              {/* Details */}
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
                    ${selectedProduct.price}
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

export default WomenWears;
