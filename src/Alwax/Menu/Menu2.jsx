import React from "react";
import { motion } from "framer-motion";

export default function MenuHero2() {
  return (
    <section className="flex flex-col-reverse md:flex-row items-center justify-between p-8 bg-red-50 rounded-lg shadow-md mt-10">
      
      {/* Hero Image */}
      <motion.img
        src="https://i.pinimg.com/1200x/71/f8/dd/71f8dd52a02a233c46f1ab4d88d22f7a.jpg"
        alt="Special Dish"
        className="w-full md:w-1/2 h-80 md:h-96 object-cover rounded-lg mt-6 md:mt-0"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Text Content */}
      <div className="space-y-4 md:w-1/2 md:pl-10">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-red-600"
        >
          Today’s Special
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-700"
        >
          Try our chef’s special dish prepared with fresh ingredients. Limited time offer!
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-6 py-3 bg-yellow-500 text-white rounded-lg mt-4"
        >
          Order Now
        </motion.button>
      </div>

    </section>
  );
}
