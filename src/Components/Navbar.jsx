import React, { useState } from "react";
import { navlinks } from "../Constant";
import { Link } from "react-router-dom";
import { BiMenuAltRight } from "react-icons/bi";
import { AiOutlineClose } from "react-icons/ai";
import { AnimatePresence, motion } from "framer-motion";

const sideVariants = {
  open: {
    opacity: 1,
    x: 0,
    transition: { type: "spring", stiffness: 300, damping: 30 },
  },
  closed: {
    opacity: 0,
    x: "100%",
    transition: { duration: 0.3 },
  },
};

const itemVariants = {
  open: { opacity: 1, y: 0 },
  closed: { opacity: 0, y: -20 },
};

const Navbar = () => {
  const [isMenuOpen, setMenuOpen] = useState(false);

  const handleMenuClick = () => {
    setMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <>
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full bg-white shadow-lg z-[100]">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center relative">
          {/* Logo */}
          <div className="relative">
            <Link to={"/"}>
              <h1 className="text-2xl font-bold text-black">Delightful Dining</h1>
            </Link>
            <div className="wavy-line"></div>
          </div>

          {/* Desktop Links */}
          <div className="hidden md:flex gap-6">
            {navlinks.map((link, index) => (
              <Link key={index} to={link.url} className="text-lg font-semibold hover:text-yellow-500">
                {link.title}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden z-[110]" onClick={handleMenuClick}>
            {isMenuOpen ? (
              <AiOutlineClose size={30} className="text-black" />
            ) : (
              <BiMenuAltRight size={35} className="text-black" />
            )}
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.aside
            initial="closed"
            animate="open"
            exit="closed"
            variants={sideVariants}
            className="fixed top-0 right-0 h-screen w-[70vw] bg-white shadow-xl z-[105] pt-24 px-6"
          >
            <motion.ul className="flex flex-col gap-6">
              {navlinks.map((link, index) => (
                <motion.li
                  key={index}
                  variants={itemVariants}
                  onClick={closeMenu}
                  className="text-lg font-semibold hover:text-yellow-500"
                >
                  <Link to={link.url}>{link.title}</Link>
                </motion.li>
              ))}
            </motion.ul>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* 3D Cubes */}
      <div className="cube-container fixed bottom-5 right-5 flex space-x-4 z-[90]">
        <div className="cube cube1"></div>
        <div className="cube cube2"></div>
        <div className="cube cube3"></div>
      </div>
    </>
  );
};

export default Navbar;
