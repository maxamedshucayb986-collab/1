import React from "react";
import { motion } from "framer-motion";

export default function ContactHero1() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-8 bg-yellow-50 rounded-lg shadow-md">

      {/* Hero Image */}
      <motion.img
        src="/contact-hero.jpg"
        alt="Contact Us"
        className="w-full md:w-1/2 h-80 md:h-96 object-cover rounded-lg mt-6 md:mt-0"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Contact Info */}
      <div className="space-y-4 md:w-1/2 md:pl-10">
        <motion.h2
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="text-3xl md:text-4xl font-bold text-yellow-700"
        >
          Get in Touch
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-gray-700"
        >
          Have questions or want to make a reservation? Reach out to us via phone, email, or visit our location.
        </motion.p>

        <div className="space-y-2 text-gray-800">
          <p><strong>Phone:</strong> +252 61 234 5678</p>
          <p><strong>Email:</strong> info@restaurant.com</p>
          <p><strong>Address:</strong> 123 Main Street, Mogadishu, Somalia</p>
        </div>
      </div>

    </section>
  );
}
