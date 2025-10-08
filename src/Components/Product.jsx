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
    title: "Women western",
    rating: 4.5,
    color: "Navy Blue",
    aosDelay: "200",
  },
  {
    id: 3,
    img: img4,
    title: "Goggles",
    rating: 4.7,
    color: "brown",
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
    <div id="top-rated" className="mt-14 mb-12">
      <div className="container">
        {/* Header section */}
        <div className="text-center mb-10 max-w-[600px] mx-auto">
          <h1 data-aos="fade-up" className="text-4xl text-orange-500 font-bold">
            Our Top Rated Products
          </h1>
          <p data-aos="fade-up" className="text-2xl text-gray-500 mt-5">
            Here are our Top Selling Products for you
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

export default Product;
