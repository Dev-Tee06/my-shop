import React from "react";
import shirt1 from "../assets/shirt1.jpeg";
import shoe1 from "../assets/shoe1.jpeg";
import native3 from "../assets/native3.jpeg";
import { FaStar } from "react-icons/fa";

const ProductsData = [
  {
    id: 1,
    img: shirt1,
    title: "Casual Wear",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    img: shoe1,
    title: "Male FootWears",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: native3,
    title: "Male Native Wears",
    description:
      "lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];
const TopProducts = ({ handleOrderPopup }) => {
  return (
    <div id="top-trending">
      <div className=" bg-[#f0f0f0] min-h-[700px] mb-40 w-full">
        {/* Header section */}
        <div className="mt-20 ">
          <p
            data-aos="fade-up"
            className="text-4xl pt-14 text-orange-500 font-bold text-center  "
          >
            Here are our Top Trending Products for you
          </p>
          <p
            data-aos="fade-up"
            className="text-1xl pt-4 text-center  text-gray-400"
          >
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Sit
            asperiores modi Sit asperiores modi
          </p>
        </div>
        {/* Body section */}
        <div className="grid grid-cols-1 mt-20 sm:grid-cols-2 md:grid-cols-3 gap-20 md:gap-10 place-items-center">
          {ProductsData.map((data) => (
            <div
              key={data.id}
              data-aos="zoom-in"
              className="rounded-2xl bg-[#fff] dark:white 
             hover:bg-black/80 dark:hover:bg-primary hover:text-black 
             relative shadow-xl duration-300 group max-w-[300px] w-full flex flex-col items-center p-6"
            >
              {/* image section */}
              <div className="flex justify-center">
                <img
                  src={data.img}
                  alt={data.title}
                  className="max-w-[160px] object-contain group-hover:scale-105 duration-300 drop-shadow-md"
                />
              </div>

              {/* details section */}
              <div className="p-4 text-center mt-4">
                {/* star rating */}
                <div className="w-full flex items-center justify-center gap-1 mb-2">
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                  <FaStar className="text-yellow-400" />
                </div>
                <h1 className="text-xl text-black dark:text-white font-bold">
                  {data.title}
                </h1>
                <p className="text-gray-900 dark:text-black group-hover:text-white duration-300 text-sm line-clamp-2">
                  {data.description}
                </p>
                <button
                  className="bg-orange-500 hover:scale-105 duration-300  text-white py-1 px-4 rounded-full mt-4 group-hover:bg-white group-hover:text-black"
                  onClick={handleOrderPopup}
                >
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TopProducts;
