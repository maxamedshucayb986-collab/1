import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FaUtensils } from "react-icons/fa";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-50 backdrop-blur-sm bg-white/80 shadow-md"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <FaUtensils className="text-orange-600 text-2xl" />
          <span className="font-bold text-xl text-gray-800">TasteHub</span>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden md:flex space-x-8 font-medium text-gray-700">
          {["Home", "Menu", "About", "Book", "Contact"].map((link) => (
            <Link
              key={link}
              to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
              className="relative group"
            >
              {link}
              <motion.span
                className="absolute left-0 -bottom-1 w-0 h-1 bg-orange-600 rounded-full"
                layoutId="underline"
                transition={{ duration: 0.3 }}
                whileHover={{ width: "100%" }}
              />
            </Link>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <button
          className="md:hidden relative w-8 h-8 flex flex-col justify-between items-center"
          onClick={() => setOpen(!open)}
        >
          <span
            className={`block h-1 w-full bg-gray-700 rounded transform transition duration-300 ${
              open ? "rotate-45 translate-y-3" : ""
            }`}
          />
          <span
            className={`block h-1 w-full bg-gray-700 rounded transition duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-1 w-full bg-gray-700 rounded transform transition duration-300 ${
              open ? "-rotate-45 -translate-y-3" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            className="md:hidden bg-white shadow-md flex flex-col items-center py-6 space-y-4 border-t border-gray-200"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -50, opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {["Home", "Menu", "About", "Book", "Contact"].map((link) => (
              <Link
                key={link}
                to={link === "Home" ? "/" : `/${link.toLowerCase()}`}
                className="text-gray-700 font-medium text-lg hover:text-orange-600 transition"
                onClick={() => setOpen(false)}
              >
                {link}
              </Link>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
