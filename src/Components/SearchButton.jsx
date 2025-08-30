import React, { useState } from "react";
import { motion } from "framer-motion";
import { FiSearch } from "react-icons/fi";
const SearchButton = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [searchText, setSearchText] = useState("");

  return (
    <>

      <div className="search flex items-center justify-center pt-120">
      <motion.div
        initial={{ width: "7rem" }}
        animate={{ width: isExpanded ? "20rem" : "7rem" }}
        className="flex items-center bg-white border border-gray-300 shadow-md rounded-full px-2 overflow-hidden"
      >
        {/* Search Icon */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center justify-center w-8 h-8 focus:outline-none"
        >
          <FiSearch className="w-5 h-5 text-gray-500" />
        </button>

        {/* Search Input */}
        {isExpanded && (
          <motion.input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder="Type here to search..."
            className="flex-1 h-full pl-2 text-sm text-gray-700 focus:outline-none"
            autoFocus
          />
        )}
      </motion.div>
      
    </div>

    </>
  );
};

export default SearchButton;
