import React from "react";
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

import { FaStar } from "react-icons/fa6";
import { useCart } from "../Components/CartContext"; // ✅ Import cart context

const ProductsData = [
  {
    id: 1,
    img: baggy,
    title: "Male Baggy Wear",
    rating: 5.0,
    color: "Cream",
    price: 1000,
    aosDelay: "0",
  },
  {
    id: 2,
    img: fila,
    title: "Male Fila",
    rating: 4.5,
    color: "Blue",
    price: 900,
    aosDelay: "200",
  },
  {
    id: 3,
    img: suit,
    title: "Designer Suit",
    rating: 4.7,
    color: "Ash",
    price: 1500,
    aosDelay: "400",
  },
  {
    id: 4,
    img: fila2,
    title: "Male Designer Fila",
    rating: 4.4,
    color: "Cream",
    price: 1800,
    aosDelay: "600",
  },
  {
    id: 5,
    img: native1,
    title: "Male Native Wear",
    rating: 4.5,
    color: "Blue",
    price: 1500,
    aosDelay: "800",
  },
  {
    id: 6,
    img: native2,
    title: "Male Native Wear",
    rating: 4.6,
    color: "Black",
    price: 2500,
    aosDelay: "1000",
  },
  {
    id: 7,
    img: native3,
    title: "Male Native Wear",
    rating: 4.8,
    color: "Ash",
    price: 600,
    aosDelay: "1200",
  },
  {
    id: 8,
    img: palm1,
    title: "Male Designer Palm",
    rating: 4.6,
    color: "Black",
    price: 800,
    aosDelay: "1400",
  },
  {
    id: 9,
    img: shoe1,
    title: "Male Docs",
    rating: 4.9,
    color: "Black",
    price: 500,
    aosDelay: "1600",
  },
  {
    id: 10,
    img: palm2,
    title: "Male Designer Palm",
    rating: 5.0,
    color: "Ash",
    price: 2000,
    aosDelay: "1800",
  },
  {
    id: 11,
    img: img2,
    title: "Male Sweatshirt",
    rating: 5.0,
    color: "Black",
    price: 1000,
    aosDelay: "2000",
  },
  {
    id: 12,
    img: img5,
    title: "Male Designer Suit",
    rating: 5.0,
    color: "Black",
    price: 3000,
    aosDelay: "2200",
  },
  {
    id: 13,
    img: shirt1,
    title: "Male Vintage Shirt",
    rating: 5.0,
    color: "Floral",
    price: 2000,
    aosDelay: "2400",
  },
  {
    id: 14,
    img: shirt2,
    title: "Male Designer Shirt",
    rating: 5.0,
    color: "Gray",
    price: 1000,
    aosDelay: "2600",
  },
  {
    id: 15,
    img: shirt3,
    title: "Male Check Shirt",
    rating: 5.0,
    color: "White",
    price: 900,
    aosDelay: "2800",
  },
];

const MensWear = () => {
  const { addToCart } = useCart(); // ✅ use addToCart from context

  return (
    <div id="mens-wear" className="mt-40">
      <div className="container">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <h1 data-aos="fade-up" className="text-5xl text-orange-500 font-bold">
            Here are Our Men Wears
          </h1>
          <p data-aos="fade-up" className="text-2xl text-gray-500 mt-5">
            Our Best Selling Men Wears Curated Just for You
          </p>
        </div>
        {/* Body section */}
        <div>
          <div className="grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5">
            {/* card section */}
            {ProductsData.map((data) => (
              <div
                data-aos="fade-up"
                data-aos-delay={data.aosDelay}
                key={data.id}
                className="space-y-3"
              >
                <img
                  src={data.img}
                  alt={data.title}
                  className="h-[220px] w-[150px] object-cover rounded-[30px]"
                />
                <div>
                  <h3 className="font-bold text-orange-500 text-1xl">
                    {data.title}
                  </h3>
                  <p className="text-sm text-gray-600">{data.color}</p>
                  <div className="flex items-center gap-1">
                    <FaStar className="text-yellow-400" />
                    <span>{data.rating}</span>
                  </div>
                  <p className="font-bold  text-gray-600">₦{data.price}</p>
                  <button
                    className="bg-orange-500 hover:scale-105 duration-300 text-white py-1 px-4 rounded-full mt-4"
                    onClick={() => addToCart(data)} // ✅ Add product to cart
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          {/* view all button */}
          <div className="flex justify-center">
            <button className="text-center mt-10 cursor-pointer bg-orange-500 text-white py-1 px-5 rounded-md hover:bg-orange-600">
              View All
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MensWear;
