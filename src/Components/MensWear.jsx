import React, { useState } from "react";
import { FaStar, FaTimes } from "react-icons/fa";
import { useCart } from "../Components/CartContext";

import baggy from "../assets/baggy.jpeg";
import fila from "../assets/fila.jpeg";
import fila2 from "../assets/fila2.jpeg";
import native1 from "../assets/native1.jpeg";
import native2 from "../assets/native2.jpeg";
import native3 from "../assets/native3.jpeg";
import palm1 from "../assets/palm1.jpeg";
import palm2 from "../assets/palm2.jpeg";
import suit from "../assets/suit.jpeg";
import img2 from "../assets/img2.jpeg";
import img5 from "../assets/img5.jpeg";
import shirt1 from "../assets/shirt1.jpeg";
import shirt2 from "../assets/shirt2.jpeg";
import shirt3 from "../assets/shirt3.jpeg";
import shoe1 from "../assets/shoe1.jpeg";

const ProductsData = [
  {
    id: 1,
    img: baggy,
    title: "Male Baggy Wear",
    rating: 5,
    color: "Cream",
    price: 1000,
    badge: "New",
    aosDelay: "0",
    description: "Comfortable baggy wear perfect for casual outings.",
  },
  {
    id: 2,
    img: fila,
    title: "Male Fila",
    rating: 4.5,
    color: "Blue",
    price: 900,
    badge: "",
    aosDelay: "200",
    description: "Stylish fila shoes for a trendy look.",
  },
  {
    id: 3,
    img: suit,
    title: "Designer Suit",
    rating: 4.7,
    color: "Ash",
    price: 1500,
    badge: "Hot",
    aosDelay: "400",
    description: "Elegant designer suit for formal events.",
  },
  {
    id: 4,
    img: fila2,
    title: "Male Designer Fila",
    rating: 4.4,
    color: "Cream",
    price: 1800,
    badge: "",
    aosDelay: "600",
    description: "Premium designer fila footwear.",
  },
  {
    id: 5,
    img: native1,
    title: "Male Native Wear",
    rating: 4.5,
    color: "Blue",
    price: 1500,
    badge: "Hot",
    aosDelay: "800",
    description: "Traditional native attire with a modern touch.",
  },
  {
    id: 6,
    img: native2,
    title: "Male Native Wear",
    rating: 4.6,
    color: "Black",
    price: 2500,
    badge: "",
    aosDelay: "1000",
    description: "Premium native outfit for all occasions.",
  },
  {
    id: 7,
    img: native3,
    title: "Male Native Wear",
    rating: 4.8,
    color: "Ash",
    price: 600,
    badge: "New",
    aosDelay: "1200",
    description: "Vibrant native wear for casual events.",
  },
  {
    id: 8,
    img: palm1,
    title: "Male Designer Palm",
    rating: 4.6,
    color: "Black",
    price: 800,
    badge: "",
    aosDelay: "1400",
    description: "Stylish palm wear for modern men.",
  },
  {
    id: 9,
    img: shoe1,
    title: "Male Docs",
    rating: 4.9,
    color: "Black",
    price: 500,
    badge: "Hot",
    aosDelay: "1600",
    description: "Classic male docs for everyday wear.",
  },
  {
    id: 10,
    img: palm2,
    title: "Male Designer Palm",
    rating: 5,
    color: "Ash",
    price: 2000,
    badge: "",
    aosDelay: "1800",
    description: "Luxury designer palm footwear.",
  },
  {
    id: 11,
    img: img2,
    title: "Male Sweatshirt",
    rating: 5,
    color: "Black",
    price: 1000,
    badge: "",
    aosDelay: "2000",
    description: "Cozy sweatshirt for all seasons.",
  },
  {
    id: 12,
    img: img5,
    title: "Male Designer Suit",
    rating: 5,
    color: "Black",
    price: 3000,
    badge: "New",
    aosDelay: "2200",
    description: "High-end designer suit for formal wear.",
  },
  {
    id: 13,
    img: shirt1,
    title: "Male Vintage Shirt",
    rating: 5,
    color: "Floral",
    price: 2000,
    badge: "",
    aosDelay: "2400",
    description: "Classic vintage shirt with modern pattern.",
  },
  {
    id: 14,
    img: shirt2,
    title: "Male Designer Shirt",
    rating: 5,
    color: "Gray",
    price: 1000,
    badge: "Hot",
    aosDelay: "2600",
    description: "Designer shirt for smart casual looks.",
  },
  {
    id: 15,
    img: shirt3,
    title: "Male Check Shirt",
    rating: 5,
    color: "White",
    price: 900,
    badge: "",
    aosDelay: "2800",
    description: "Trendy checkered shirt for everyday use.",
  },
];

const MensWear = () => {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <div id="mens-wear" className="mt-25 bg-gray-50 py-20">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <h1
            data-aos="fade-up"
            className="text-5xl font-extrabold text-orange-500"
          >
            Our Classy Men Wears
          </h1>
          <p data-aos="fade-up" className="mt-4 text-gray-500 text-xl">
            Browse through our curated collection of trendy men’s wears designed
            for style and comfort.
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
            View All Products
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

export default MensWear;
