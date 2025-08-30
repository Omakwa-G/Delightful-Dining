import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

import d2 from "../assets/desserts (2).jpg";
import d9 from "../assets/desserts (9).jpg";
import doughnut from "../assets/doughnut.jpg";
import spag from "../assets/spag.jpg";
import old from "../assets/old.jpg";
import d4 from "../assets/desserts (4).jpg";
import beautifulbreakfast from "../assets/beautifulbreakfast.jpg";
import steak from "../assets/steak.jpg";

// Navbar with animation
const Navbar = () => (
  <motion.nav
    initial={{ y: -80, opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="fixed top-0 left-0 w-full bg-white shadow-md z-50 p-4"
  >
    <h1 className="text-xl font-bold tracking-wide">Delightful Dining</h1>
  </motion.nav>
);

// FoodCard with animations
const FoodCard = ({ image, name, price, description, delay }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
      whileHover={{
        scale: 1.05,
        boxShadow: "0px 10px 25px rgba(0,0,0,0.15)",
      }}
      transition={{ duration: 0.6, ease: "easeOut", delay }}
      className="w-80 bg-white rounded-2xl shadow-lg overflow-hidden m-4 cursor-pointer"
    >
      <motion.img
        src={image}
        alt={name}
        className="w-full h-48 object-cover"
        whileHover={{ scale: 1.1 }}
        transition={{ duration: 0.4 }}
      />
      <div className="p-4">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.2 }}
          className="text-xl font-bold"
        >
          {name}
        </motion.h2>
        <p className="text-gray-600">{description}</p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: delay + 0.3 }}
          className="mt-2 text-lg font-semibold text-green-600"
        >
          ${price}
        </motion.div>
      </div>
    </motion.div>
  );
};

const Slideshow = () => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, ease: "easeOut" }}
      className="relative"
    >
      <Navbar />

      {/* Signature Dishes Section */}
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 bg-white py-20"
      >
        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.2em" }}
          animate={inView ? { opacity: 1, letterSpacing: "0.05em" } : {}}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-center mb-14 text-gray-800"
        >
          Signature Dishes
        </motion.h1>

        {/* Cards */}
        <div className="flex flex-wrap justify-center">
          <FoodCard
            image={d2}
            name="Italian Delight"
            price="12.99"
            description="Delicious Italian delicacy with a rich taste with berries."
            delay={0.1}
          />
          <FoodCard
            image={d9}
            name="Luxurious Bonessa"
            price="10.99"
            description="Interesting recipe with a prolonged and enriched aftertaste."
            delay={0.2}
          />
          <FoodCard
            image={doughnut}
            name="Doughnut"
            price="15.99"
            description="Milky doughnut with balanced sweetness with icing on top."
            delay={0.3}
          />
          <FoodCard
            image={spag}
            name="Back In Italy Spaghetti"
            price="12.00"
            description="Sweet spaghetti carbonara with exquisite taste and texture."
            delay={0.4}
          />
          <FoodCard
            image={old}
            name="Chicken Egg Vegetable Rice"
            price="280.50"
            description="A burst of protein with an enriched taste."
            delay={0.5}
          />
          <FoodCard
            image={d4}
            name="Chocolate Icing Cookies"
            price="15.99"
            description="An innovation into truly interesting and refreshing sweets."
            delay={0.6}
          />
          <FoodCard
            image={beautifulbreakfast}
            name="Breakfast Love Cakes"
            price="15.99"
            description="A breakfast full platter filled with interesting tastes and wanting more."
            delay={0.7}
          />
          <FoodCard
            image={steak}
            name="Steak Delicious"
            price="21.50"
            description="A satisfying steak with a burst of extraordinary."
            delay={0.8}
          />
        </div>
      </motion.div>
    </motion.div>


  );
};

export default Slideshow;
