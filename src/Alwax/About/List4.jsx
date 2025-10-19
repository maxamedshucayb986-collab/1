import React from "react";
import { motion } from "framer-motion";

export default function AboutHero4() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-8 bg-blue-50 rounded-lg shadow-md mt-10">

      {/* Hero Image */}
      <motion.img
        src="https://i.pinimg.com/736x/59/54/ad/5954ad7e10bec0c3153ae92ac71b47a3.jpg"
        alt="Visit Us"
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
          className="text-3xl md:text-4xl font-bold text-blue-700"
        >
          Visit Us Today
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-700"
        >
          Come and enjoy our delicious meals in a cozy atmosphere. Book a table or order online now!
        </motion.p>
        <motion.button
          whileHover={{ scale: 1.1 }}
          className="px-6 py-3 bg-red-500 text-white rounded-lg mt-4"
        >
          Book a Table
        </motion.button>
      </div>

    </section>
  );
}
