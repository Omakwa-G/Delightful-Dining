import React, { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaLocationArrow, FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import { motion } from "framer-motion";

// Contact Page Component
const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && email && message) {
      setSuccess(true);
      setName("");
      setEmail("");
      setMessage("");
    } else {
      setSuccess(false);
      alert("Please fill in all fields.");
    }
  };

  return (
    <div className="bg-white min-h-screen py-12 px-8">
      <div className="max-w-4xl mx-auto bg-gradient-to-b rounded-xl shadow-xl p-10">
        {/* Contact Header */}
        <motion.h1
          className="text-5xl font-bold text-center text-gray-800 mb-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Get In Touch With Us
        </motion.h1>

        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="space-y-4">
            <div className="relative">
              <label htmlFor="name" className="text-lg font-semibold text-gray-700 absolute top-[-10px] left-4 bg-white px-2">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                className="w-full p-5 pl-16 bg-gray-100 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Full Name"
              />
            </div>

            <div className="relative">
              <label htmlFor="email" className="text-lg font-semibold text-gray-700 absolute top-[-10px] left-4 bg-white px-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-5 pl-16 bg-gray-100 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Your Email"
              />
            </div>

            <div className="relative">
              <label htmlFor="message" className="text-lg font-semibold text-gray-700 absolute top-[-10px] left-4 bg-white px-2">
                Your Message
              </label>
              <textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
                rows="6"
                className="w-full p-5 pl-16 bg-gray-100 border border-gray-300 rounded-lg shadow-md focus:outline-none focus:ring-2 focus:ring-gray-500"
                placeholder="Type your message"
              />
            </div>
          </div>

          <motion.button
            type="submit"
            className="w-full bg-gradient-to-r from-yellow-500 via-orange-600 to-red-600 text-white font-semibold text-lg py-4 rounded-lg shadow-md hover:bg-gradient-to-r hover:from-yellow-400 hover:via-orange-500 hover:to-red-500"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Send Message
          </motion.button>
        </form>

        {success && (
          <div className="text-center mt-8">
            <motion.div
              className="bg-green-100 text-green-800 p-4 rounded-lg shadow-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1 }}
            >
              Your message has been successfully sent! We will get back to you shortly.
            </motion.div>
          </div>
        )}
        
        {/* Contact Information */}
        <div className="mt-12 text-center space-y-8">
          <h2 className="text-3xl font-semibold text-gray-800">Contact Information</h2>
          <div className="flex justify-center space-x-16 text-xl text-gray-700">
            <div className="flex items-center space-x-4">
              <FaPhoneAlt className="text-2xl" />
              <span>+1 234 567 890</span>
            </div>
            <div className="flex items-center space-x-4">
              <FaEnvelope className="text-2xl" />
              <span>contact@restaurant.com</span>
            </div>
            <div className="flex items-center space-x-4">
              <FaLocationArrow className="text-2xl" />
              <span>Main Street, Port Harcourt, Nigeria</span>
            </div>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-12 text-center">
          <h3 className="text-2xl font-semibold text-gray-800">Follow Us</h3>
          <div className="flex justify-center space-x-8 mt-4 text-gray-700">
            <motion.a
              href="https://www.facebook.com"
              target="_blank"
              className="text-3xl hover:text-gray-900"
              whileHover={{ scale: 1.1 }}
            >
              <FaFacebook />
            </motion.a>
            <motion.a
              href="https://www.instagram.com"
              target="_blank"
              className="text-3xl hover:text-gray-900"
              whileHover={{ scale: 1.1 }}
            >
              <FaInstagram />
            </motion.a>
            <motion.a
              href="https://www.twitter.com"
              target="_blank"
              className="text-3xl hover:text-gray-900"
              whileHover={{ scale: 1.1 }}
            >
              <FaTwitter />
            </motion.a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
