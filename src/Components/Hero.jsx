import React from "react";
import man1 from "../assets/man1.jpeg";
import woman from "../assets/woman.jpeg";
import sales from "../assets/sales.jpeg";
import Slider from "react-slick";

// Import slick css
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ImageList = [
  {
    id: 1,
    img: man1,
    title: "Upto 30% off on all Men's Wear",
    description:
      "Lorem His Life will forever be Changed dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 2,
    img: woman,
    title: "30% off on all Women's Wear",
    description:
      "Who's there lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    id: 3,
    img: sales,
    title: "20% off on all Products Sale",
    description:
      "Consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
];

const Hero = ({ handleOrderPopup }) => {
  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToScroll: 1,
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return (
    <div className="relative mt-25  overflow-hidden min-h-[550px] sm:min-h-[650px] bg-[#f0f0f0] flex justify-center items-center">
      {/* background pattern */}
      <div className="h-[700px] w-[700px] bg-orange/40 absolute -top-1/2 right-0 rounded-3xl rotate-45 -z-10"></div>

      {/* hero section */}
      <div className="container mt-16 pb-8 sm:pb-0">
        <Slider {...settings}>
          {ImageList.map((data) => (
            <div key={data.id}>
              <div className="grid grid-cols-1 sm:grid-cols-2">
                {/* text content */}
                <div className="flex flex-col justify-center gap-4 pt-12 sm:pt-0 text-center sm:text-left order-2 sm:order-1 relative z-20">
                  <h1 className="text-4xl sm:text-5xl text-orange-500 lg:text-8xl font-bold">
                    {data.title}
                  </h1>
                  <p className="text-1xl font-bold text-gray-600">
                    {data.description}
                  </p>
                  <div>
                    <button
                      onClick={() => console.log("Clicked!")}
                      className="bg-orange-600 hover:bg-orange-700 text-white py-2 px-4 rounded-full shadow-md"
                    >
                      Order Now
                    </button>
                  </div>
                </div>

                {/* image section */}
                <div className="order-1 sm:order-2">
                  <img
                    src={data.img}
                    alt={data.title}
                    className="w-[300px] h-[300px] rounded-[60px] sm:h-[450px] sm:w-[450px] object-contain mx-auto"
                  />
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default Hero;
