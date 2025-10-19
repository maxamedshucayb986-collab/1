import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero4() {
  const [hoveredChef, setHoveredChef] = useState(null);

  const chefs = [
    {
      id: 1,
      name: "Chef Amina",
      role: "Head Chef",
      img: "https://i.pinimg.com/736x/aa/37/7a/aa377a41ce5e5e409c38c40ac611eb66.jpg",
      bio: "Specializes in modern cuisine and has 10+ years of international experience.",
    },
    {
      id: 2,
      name: "Chef Yusuf",
      role: "Pastry Specialist",
      img: "https://i.pinimg.com/736x/8a/cd/f0/8acdf02f50835e846520847d522b1793.jpg",
      bio: "Master of pastries and desserts, creating visually stunning and tasty treats.",
    },
    {
      id: 3,
      name: "Chef Lina",
      role: "Sous Chef",
      img: "https://i.pinimg.com/736x/37/e4/eb/37e4eb3626f8d09050eccddc414dc8a7.jpg",
      bio: "Expert in sauces and side dishes, ensures every dish is perfectly balanced.",
    },
  ];

  return (
    <section className="py-20 bg-white text-center">
      <motion.h2
        className="text-4xl font-bold text-gray-800 mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Meet Our <span className="text-orange-600">Chefs</span>
      </motion.h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6">
        {chefs.map((chef, index) => (
          <motion.div
            key={chef.id}
            className="bg-gray-50 rounded-2xl shadow-md overflow-hidden relative cursor-pointer"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 20px 40px rgba(0,0,0,0.2)" }}
            onMouseEnter={() => setHoveredChef(chef.id)}
            onMouseLeave={() => setHoveredChef(null)}
          >
            <div className="overflow-hidden">
              <motion.img
                src={chef.img}
                alt={chef.name}
                className="w-full h-72 object-cover"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.4 }}
              />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-semibold text-gray-800">{chef.name}</h3>
              <p className="text-orange-600 font-medium">{chef.role}</p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                className="mt-4 px-4 py-2 bg-orange-600 text-white rounded-full font-medium transition duration-300"
              >
                View Profile
              </motion.button>

              {/* Tooltip / Bio */}
              <AnimatePresence>
                {hoveredChef === chef.id && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-6 left-1/2 transform -translate-x-1/2 bg-white border border-gray-300 text-gray-800 px-4 py-2 rounded-lg shadow-md w-64 text-sm"
                  >
                    {chef.bio}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
