import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Hero5() {
  return (
    <section className="relative py-32 bg-gradient-to-r from-orange-500 to-yellow-400 text-white overflow-hidden">
      
      {/* Decorative floating shapes */}
      <motion.div
        className="absolute top-10 left-10 w-32 h-32 bg-white/20 rounded-full blur-3xl"
        animate={{ y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-40 h-40 bg-white/20 rounded-full blur-3xl"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 text-center px-4 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Craving Something Delicious?
        </h2>
        <p className="text-lg md:text-xl mb-8">
          Order your favorite dishes now and enjoy the taste of freshness and passion.
        </p>
        <Link
          to="/menu"
          className="inline-block bg-white text-orange-500 font-bold px-8 py-4 rounded-full hover:bg-orange-500 hover:text-white transition duration-300 shadow-lg"
        >
          Order Now
        </Link>
      </motion.div>
    </section>
  );
}
