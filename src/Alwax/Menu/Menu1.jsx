import React from "react";
import { motion } from "framer-motion";

export default function MenuHero() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-8 bg-yellow-50 rounded-lg shadow-md">
      
      {/* Text Content */}
      <div className="space-y-4 md:w-1/2">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-4xl md:text-5xl font-bold"
        >
          Explore Our Delicious Menu
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-700"
        >
          From breakfast to desserts, we have everything to satisfy your taste buds.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-6 py-3 bg-red-500 text-white rounded-lg mt-4"
        >
          Order Now
        </motion.button>
      </div>

      {/* Hero Image */}
      <motion.img
        src="https://i.pinimg.com/736x/9a/a3/25/9aa325b4153639258349e4e68c00143a.jpg"
        alt="Menu Hero"
        className="w-full md:w-1/2 h-80 md:h-96 object-cover rounded-lg mt-6 md:mt-0"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />
    </section>
  );
}
