import React from "react";
import { motion } from "framer-motion";
import men1 from "../assets/men1.jpeg";
import hero1 from "../assets/hero1.jpg";
import hero2 from "../assets/hero2.jpeg";
import Slider from "react-slick";

// Slick styles
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const ImageList = [
  {
    id: 1,
    img: men1,
    title: "Up to 30% Off Men's Wear",
    description:
      "Upgrade your style with premium men's fashion designed for confidence, comfort, and impact.",
  },
  {
    id: 2,
    img: hero1,
    title: "30% Off Women's Collection",
    description:
      "Elegant, bold, and timeless pieces crafted to celebrate modern women.",
  },
  {
    id: 3,
    img: hero2,
    title: "20% Off Storewide Sale",
    description:
      "Limited-time deals across all categories. Shop smart, save big.",
  },
];

const Hero = ({ handleOrderPopup }) => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 900,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4500,
    cssEase: "ease-in-out",
    pauseOnHover: true,
  };

  const fadeUpVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-orange-50 pt-20">
      {/* Decorative shapes */}
      <div className="absolute -top-24 -right-24 w-[500px] h-[500px] bg-orange-200/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-orange-300/20 rounded-full blur-3xl"></div>

      <div className="container mx-auto px-6 py-16 sm:py-20 lg:py-24">
        <Slider {...settings}>
          {ImageList.map((data) => (
            <div key={data.id}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                {/* TEXT CONTENT */}
                <motion.div
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.3 }}
                  variants={{
                    visible: { transition: { staggerChildren: 0.2 } },
                  }}
                  className="space-y-6 text-center lg:text-left z-10 relative"
                >
                  <motion.span
                    variants={fadeUpVariant}
                    className="inline-block px-4 py-1 text-sm font-semibold text-orange-600 bg-orange-100 rounded-full"
                  >
                    Limited Offer
                  </motion.span>

                  <motion.h1
                    variants={fadeUpVariant}
                    className="text-4xl sm:text-5xl lg:text-6xl font-extrabold leading-tight text-gray-900"
                  >
                    {data.title}
                  </motion.h1>

                  <motion.p
                    variants={fadeUpVariant}
                    className="text-lg text-gray-600 max-w-xl mx-auto lg:mx-0"
                  >
                    {data.description}
                  </motion.p>

                  <motion.div
                    variants={fadeUpVariant}
                    className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                  >
                    <button
                      onClick={handleOrderPopup}
                      className="bg-orange-600 hover:bg-orange-700 text-white px-8 py-3 rounded-full font-semibold shadow-lg transition-all duration-300 hover:shadow-orange-500/30 hover:-translate-y-1"
                    >
                      Shop Now
                    </button>

                    <button className="border border-gray-300 hover:border-orange-500 text-gray-800 px-8 py-3 rounded-full font-semibold transition-all duration-300 hover:text-orange-600 hover:bg-orange-50"
                    >
                      Explore Collection
                    </button>
                  </motion.div>
                </motion.div>

                {/* IMAGE */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                  className="relative flex justify-center z-10"
                >
                  <div className="absolute inset-0 bg-orange-200/30 rounded-[70px] rotate-6 scale-95 transition-transform duration-500 group-hover:rotate-12"></div>
                  <img
                    src={data.img}
                    alt={data.title}
                    className="relative w-[280px] sm:w-[420px] lg:w-[480px] h-[280px] sm:h-[420px] lg:h-[480px] object-cover rounded-[70px] shadow-2xl transition-transform duration-500 hover:scale-[1.02]"
                  />
                </motion.div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default Hero;
