import React from "react";
import { motion } from "framer-motion";

export default function MenuHero3() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-8 bg-green-50 rounded-lg shadow-md mt-10">

      {/* Text Content */}
      <div className="space-y-4 md:w-1/2 md:pr-10">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-green-700"
        >
          Chef’s Recommendations
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-700"
        >
          Hand-picked dishes by our chefs, guaranteed to satisfy your taste buds.
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-6 py-3 bg-red-500 text-white rounded-lg mt-4"
        >
          Explore Menu
        </motion.button>
      </div>

      {/* Hero Image */}
      <motion.img
        src="https://i.pinimg.com/736x/12/2f/ab/122fab1aa1f08b5cbfece3a81f562959.jpg"
        alt="Chef's Pick"
        className="w-full md:w-1/2 h-80 md:h-96 object-cover rounded-lg mt-6 md:mt-0"
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />
    </section>
  );
}
