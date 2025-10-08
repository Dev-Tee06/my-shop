import React from "react";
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
import { FaStar } from "react-icons/fa6";
import { useCart } from "./CartContext";

const ProductsData = [
  {
    id: 1,
    img: women1,
    title: "Women Native",
    rating: 5.0,
    color: "Green",
    price: 1000,
    aosDelay: "0",
  },
  {
    id: 2,
    img: women2,
    title: "Fancy Gown",
    rating: 4.5,
    color: "Navy Blue",
    price: 2200,
    aosDelay: "200",
  },
  {
    id: 3,
    img: women3,
    title: "Designer Suit",
    rating: 4.7,
    color: "Ash",
    price: 1500,
    aosDelay: "400",
  },
  {
    id: 4,
    img: women4,
    title: "Designers Heels",
    rating: 4.4,
    color: "Black",
    price: 1800,
    aosDelay: "600",
  },
  {
    id: 5,
    img: women5,
    title: "Office Heels",
    rating: 4.5,
    color: "Cream",
    price: 1500,
    aosDelay: "800",
  },
  {
    id: 6,
    img: women6,
    title: "Fancy Heels",
    rating: 4.6,
    color: "Red",
    price: 2500,
    aosDelay: "1000",
  },
  {
    id: 7,
    img: women7,
    title: "Ankara Palazzo",
    rating: 4.8,
    color: "Red",
    price: 600,
    aosDelay: "1200",
  },
  {
    id: 8,
    img: img3,
    title: "Fancy Tops",
    rating: 4.6,
    color: "Red",
    price: 800,
    aosDelay: "1400",
  },
  {
    id: 9,
    img: shoe1,
    title: "Female Docs",
    rating: 4.9,
    color: "Black",
    price: 500,
    aosDelay: "1600",
  },
  {
    id: 10,
    img: bag,
    title: "Designer Bag",
    rating: 5.0,
    color: "Brown",
    price: 2000,
    aosDelay: "1800",
  },
];

const WomenWears = () => {
  const { addToCart } = useCart();
  return (
    <div id="women-wear" className="mt-40">
      <div className="container">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <h1 data-aos="fade-up" className="text-5xl text-orange-500 font-bold">
            Here are Our Women Wears
          </h1>
          <p data-aos="fade-up" className="text-2xl text-gray-500 mt-5">
            Our Best Selling Women Wears Curated Just for You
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

export default WomenWears;
