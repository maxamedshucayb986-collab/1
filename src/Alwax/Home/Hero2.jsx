import React from "react";
import { motion } from "framer-motion";
import { FaLeaf, FaFireAlt, FaSmile, FaStar, FaClock, FaUtensils, FaPepperHot, FaGlassCheers, FaAward } from "react-icons/fa";

export default function Hero2() {
  const features = [
    { id: 1, icon: <FaLeaf className="text-green-500 text-4xl mb-3" />, title: "Fresh Ingredients", desc: "We only use the freshest and most natural ingredients for every dish we serve." },
    { id: 2, icon: <FaFireAlt className="text-orange-500 text-4xl mb-3" />, title: "Authentic Taste", desc: "Our chefs bring you traditional recipes with a modern twist and bold flavors." },
    { id: 3, icon: <FaSmile className="text-yellow-400 text-4xl mb-3" />, title: "Friendly Service", desc: "We treat every guest like family. Enjoy a warm welcome and great service every time." },
    { id: 4, icon: <FaStar className="text-purple-500 text-4xl mb-3" />, title: "Top Quality", desc: "Only the highest quality ingredients and meticulous preparation for every dish." },
    { id: 5, icon: <FaClock className="text-blue-500 text-4xl mb-3" />, title: "Fast Delivery", desc: "Get your favorite dishes quickly and fresh, right to your doorstep." },
    { id: 6, icon: <FaUtensils className="text-red-500 text-4xl mb-3" />, title: "Expert Chefs", desc: "Our professional chefs have years of experience creating delicious meals." },
    // { id: 7, icon: <FaPepperHot className="text-red-600 text-4xl mb-3" />, title: "Spicy Specials", desc: "For those who love bold flavors, we offer spicy and zesty options." },
    // { id: 8, icon: <FaGlassCheers className="text-pink-500 text-4xl mb-3" />, title: "Fine Drinks", desc: "Complement your meals with our selection of fine beverages and cocktails." },
    // { id: 9, icon: <FaAward className="text-yellow-500 text-4xl mb-3" />, title: "Award Winning", desc: "TasteHub is recognized for excellence in taste and service." },
  ];

  return (
    <section className="py-20 bg-white text-center">
      <motion.h2
        className="text-4xl font-bold text-gray-800 mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Why Choose <span className="text-orange-600">TasteHub</span>?
      </motion.h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-6">
        {features.map((item, index) => (
          <motion.div
            key={item.id}
            className="bg-gray-50 p-8 rounded-2xl shadow-md cursor-pointer relative overflow-hidden"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.15 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 20px 40px rgba(0,0,0,0.2)" }}
          >
            <motion.div
              whileHover={{ rotate: 15, scale: 1.2 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              {item.icon}
            </motion.div>
            <h3 className="text-xl font-semibold mb-3 text-gray-800">{item.title}</h3>
            <p className="text-gray-600">{item.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
