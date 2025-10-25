import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-blue-900 text-white shadow-md fixed w-full top-0 left-0 z-50">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold tracking-wide">
          Rise<span className="text-yellow-400">Academy</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex space-x-8 text-lg">
          <Link to="/" className="hover:text-yellow-400">Home</Link>
          <Link to="/about" className="hover:text-yellow-400">About</Link>
          <Link to="/courses" className="hover:text-yellow-400">Courses</Link>
          <Link to="/contact" className="hover:text-yellow-400">Contact</Link>
          <Link
            to="/register"
            className="bg-yellow-400 text-blue-900 font-semibold px-4 py-2 rounded-full hover:bg-yellow-500 transition"
          >
            Register
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <nav className="md:hidden bg-blue-800 flex flex-col space-y-4 px-6 py-4 text-lg">
          <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
          <Link to="/about" onClick={() => setIsOpen(false)}>About</Link>
          <Link to="/courses" onClick={() => setIsOpen(false)}>Courses</Link>
          <Link to="/contact" onClick={() => setIsOpen(false)}>Contact</Link>
          <Link
            to="/register"
            className="bg-yellow-400 text-blue-900 font-semibold px-4 py-2 rounded-full text-center"
            onClick={() => setIsOpen(false)}
          >
            Register
          </Link>
        </nav>
      )}
    </header>
  );
}

export default Header;
