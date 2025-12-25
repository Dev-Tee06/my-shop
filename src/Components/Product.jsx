import React from "react";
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
    aosDelay: "0",
  },
  {
    id: 2,
    img: img2,
    title: "Women Western",
    rating: 4.5,
    color: "Navy Blue",
    aosDelay: "200",
  },
  {
    id: 3,
    img: img4,
    title: "Goggles",
    rating: 4.7,
    color: "Brown",
    aosDelay: "400",
  },
  {
    id: 4,
    img: img5,
    title: "Tailored Suit",
    rating: 4.4,
    color: "Black",
    aosDelay: "600",
  },
  {
    id: 5,
    img: img1,
    title: "TESS T-Shirt",
    rating: 4.5,
    color: "Black",
    aosDelay: "800",
  },
];

const Product = () => {
  return (
    <section id="top-rated" className="py-20 bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14 max-w-2xl mx-auto">
          <h2
            data-aos="fade-up"
            className="text-4xl sm:text-5xl font-extrabold text-gray-900"
          >
            Top Rated Products
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-lg text-gray-600 mt-4"
          >
            Discover our best-selling products loved by customers worldwide.
          </p>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 place-items-center">
          {ProductsData.map((data) => (
            <div
              key={data.id}
              data-aos="fade-up"
              data-aos-delay={data.aosDelay}
              className="group bg-white rounded-3xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden w-full max-w-[220px]"
            >
              {/* Image */}
              <div className="relative overflow-hidden">
                <img
                  src={data.img}
                  alt={data.title}
                  className="h-[240px] w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Rating badge */}
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full flex items-center gap-1 shadow">
                  <FaStar className="text-yellow-400 text-sm" />
                  <span className="text-sm font-semibold">{data.rating}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-2 text-center">
                <h3 className="text-lg font-bold text-gray-800 group-hover:text-orange-500 transition">
                  {data.title}
                </h3>
                <p className="text-sm text-gray-500">{data.color}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="flex justify-center mt-14">
          <button className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 hover:scale-105">
            View All Products
          </button>
        </div>
      </div>
    </section>
  );
};

export default Product;
