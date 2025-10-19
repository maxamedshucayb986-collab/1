import React, { useState } from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if(email){
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000); // confirmation disappears
    }
  };

  return (
    <footer className="bg-gray-900 text-gray-200 pt-12 pb-6 relative overflow-hidden">
      
      {/* Top Section */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-6">
        
        {/* About / Logo */}
        <div>
          <h2 className="text-2xl font-bold text-orange-500 mb-4">TasteHub</h2>
          <p className="text-gray-400">
            TasteHub delivers fresh, delicious meals crafted with love. Join us for a dining experience you'll never forget!
          </p>
        </div>

        {/* Navigation Links */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["Home", "Menu", "About", "Book", "Contact"].map((link) => (
              <li key={link} className="hover:text-orange-500 transition">
                <a href={link === "Home" ? "/" : `/${link.toLowerCase()}`}>{link}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-lg mb-4">Subscribe to our Newsletter</h3>
          <form className="flex flex-col space-y-2" onSubmit={handleSubmit}>
            <div className="flex">
              <input
                type="email"
                placeholder="Your email"
                className="px-4 py-2 rounded-l-full w-full text-gray-900"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-orange-500 px-4 py-2 rounded-r-full text-white font-semibold"
              >
                <FaEnvelope />
              </motion.button>
            </div>
            {submitted && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-green-400 text-sm mt-1"
              >
                Thank you for subscribing!
              </motion.p>
            )}
          </form>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-10 pt-6 max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
        <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} TasteHub. All rights reserved.</p>
        
        <div className="flex space-x-4 mt-4 md:mt-0">
          {[FaFacebookF, FaTwitter, FaInstagram].map((Icon, index) => (
            <motion.a
              key={index}
              href="#"
              whileHover={{ scale: 1.2, color: "#F97316" }}
              className="text-gray-400 text-lg transition"
            >
              <Icon />
            </motion.a>
          ))}
        </div>
      </div>

    </footer>
  );
}
