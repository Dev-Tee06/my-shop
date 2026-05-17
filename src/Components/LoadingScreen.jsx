import React, { useEffect } from "react";
import { motion } from "framer-motion";
import brand from "../assets/brand.png";

const LoadingScreen = ({ onComplete }) => {
  useEffect(() => {
    // Unmount after 2.5 seconds
    const timer = setTimeout(() => {
      onComplete();
    }, 2500);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-white flex flex-col items-center justify-center"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{
          opacity: 1,
          scale: [0.8, 1.05, 1],
          y: [0, -10, 0],
        }}
        transition={{
          duration: 1.5,
          ease: "easeInOut",
          y: {
            repeat: Infinity,
            duration: 2,
            ease: "easeInOut",
          },
        }}
        className="relative"
      >
        {/* Soft pulse glow behind logo */}
        <div className="absolute inset-0 bg-orange-300/40 rounded-full blur-2xl animate-pulse"></div>
        <img src={brand} alt="Tess Brand" className="w-32 h-32 relative z-10 drop-shadow-xl" />
      </motion.div>
    </motion.div>
  );
};

export default LoadingScreen;
