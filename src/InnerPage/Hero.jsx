import React from "react";
import hero from "../assets/d.jpg";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { FaDungeon } from "react-icons/fa";
const HeroSection = () => {
  return (
    <div
      className="relative h-screen w-full bg-cover bg-center"
      style={{ backgroundImage: `url(${hero})` }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40 z-10"></div>

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-center items-center h-full text-center text-white px-4">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold mb-6"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2 }}
        >
          Delight in Every Bite
        </motion.h1>

        <motion.p
          className="text-md md:text-xl max-w-xl mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 1 }}
        >
          Experience gourmet dining with our handcrafted signature dishes made from the freshest ingredients.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
        <Link to={'/order'}
            className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-6 py-3 rounded-full shadow-lg transition duration-300"
          >
            Explore Menu
       </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroSection;
