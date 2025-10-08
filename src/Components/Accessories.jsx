import React from "react";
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

import { FaStar } from "react-icons/fa6";
import { useCart } from "./CartContext";

const ProductsData = [
  {
    id: 1,
    img: chain1,
    title: "Luxury Chain",
    rating: 5.0,
    color: "Ash",
    price: 1000,
    aosDelay: "0",
  },
  {
    id: 2,
    img: chain2,
    title: "Luxury Chain",
    rating: 4.5,
    color: "Ash, Black, Gold",
    price: 900,
    aosDelay: "200",
  },
  {
    id: 3,
    img: necklace1,
    title: "Luxury Necklace",
    rating: 4.7,
    color: "Ash",
    price: 1500,
    aosDelay: "400",
  },
  {
    id: 4,
    img: necklace2,
    title: "Luxury Necklace",
    rating: 4.4,
    color: "Gold",
    price: 1800,
    aosDelay: "600",
  },
  {
    id: 5,
    img: perfume1,
    title: "Chairman",
    rating: 4.5,
    color: "Black",
    price: 1500,
    aosDelay: "800",
  },
  {
    id: 6,
    img: perfume2,
    title: "Storm",
    rating: 4.6,
    color: "Gold",
    price: 2500,
    aosDelay: "1000",
  },
  {
    id: 7,
    img: perfume3,
    title: "Riggs",
    rating: 4.8,
    color: "Blue",
    price: 600,
    aosDelay: "1200",
  },
  {
    id: 8,
    img: perfume4,
    title: "OUD",
    rating: 4.6,
    color: "Black",
    price: 800,
    aosDelay: "1400",
  },
  {
    id: 9,
    img: perfume5,
    title: "Element",
    rating: 4.9,
    color: "Black",
    price: 500,
    aosDelay: "1600",
  },
  {
    id: 10,
    img: perfume6,
    title: "GK Men",
    rating: 5.0,
    color: "Brown",
    price: 2000,
    aosDelay: "1800",
  },
  {
    id: 11,
    img: ring1,
    title: "Female Knuckle Rings",
    rating: 5.0,
    color: "Gold",
    price: 1000,
    aosDelay: "2000",
  },
  {
    id: 12,
    img: watch1,
    title: "Female Luxury Watch",
    rating: 5.0,
    color: "Silver",
    price: 3000,
    aosDelay: "2200",
  },
  {
    id: 13,
    img: watch2,
    title: "Male Luxury Watch",
    rating: 5.0,
    color: "Silver",
    price: 2000,
    aosDelay: "2400",
  },
  {
    id: 14,
    img: watch3,
    title: "Male Luxury Watch",
    rating: 5.0,
    color: "Silver",
    price: 1000,
    aosDelay: "2600",
  },
  {
    id: 15,
    img: watch4,
    title: "Male Luxury Watch",
    rating: 5.0,
    color: "Gold",
    price: 900,
    aosDelay: "2800",
  },
];

const Accessories = () => {
  const { addToCart } = useCart();
  return (
    <div id="accessories" className="mt-40">
      <div className="container">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <h1 data-aos="fade-up" className="text-5xl text-orange-500 font-bold">
            Our Accessories
          </h1>
          <p data-aos="fade-up" className="text-2xl text-gray-500 mt-5">
            These are our Best Luxury Accessories and Our Beautiful Collections
            of perfumes Just for You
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
                  alt=""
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
                  <p className="font-bold  text-gray-600">${data.price}</p>
                  <button
                    className="bg-orange-500 hover:scale-105 duration-300  text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-black"
                    onClick={() => addToCart(data)}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
          {/* view all button */}
          <div className="flex justify-center">
            <button className="text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-md">
              View All Button
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Accessories;
