import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="min-h-screen bg-[url('https://i.pinimg.com/736x/66/99/d9/6699d9685050b97dbf573cd91a336d2c.jpg')] bg-cover bg-center flex items-center justify-center text-white relative overflow-hidden">
      
      {/* Overlay (dark layer) with fade-in */}
      <motion.div
        className="absolute inset-0 bg-black/60"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6 }}
        transition={{ duration: 1 }}
      />

      <motion.div
        className="relative z-10 text-center px-4 max-w-2xl"
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.3 } },
        }}
      >
        {/* Headline */}
        <motion.h1
          className="text-5xl md:text-6xl font-bold mb-4"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Welcome to <span className="text-orange-500">TasteHub</span>
        </motion.h1>

        {/* Paragraph */}
        <motion.p
          className="text-lg md:text-xl mb-8 text-gray-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          Experience the finest dishes crafted with love and passion.  
          Enjoy a taste that stays in your memory forever.
        </motion.p>

        {/* Buttons */}
        <motion.div
          className="flex justify-center space-x-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/menu"
              className="bg-orange-600 hover:bg-orange-700 text-white font-semibold px-6 py-3 rounded-full transition duration-300"
            >
              View Menu
            </Link>
          </motion.div>
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/booking"
              className="border border-white hover:bg-white hover:text-black font-semibold px-6 py-3 rounded-full transition duration-300"
            >
              Book a Table
            </Link>
          </motion.div>
        </motion.div>

        {/* Subtle floating circles animation */}
        <motion.div
          className="absolute top-10 left-10 w-32 h-32 bg-orange-400 rounded-full opacity-20 blur-3xl"
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute bottom-20 right-20 w-40 h-40 bg-yellow-400 rounded-full opacity-20 blur-3xl"
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
