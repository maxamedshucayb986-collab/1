import React from "react";
import { motion } from "framer-motion";

const chefs = [
  { name: "Chef Ahmed", img: "/chef1.jpg" },
  { name: "Chef Fatima", img: "/chef2.jpg" },
  { name: "Chef Ali", img: "/chef3.jpg" },
];

export default function AboutHero2() {
  return (
    <section className="p-8 bg-green-50 rounded-lg shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-green-700 text-center">Our Chefs</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {chefs.map((chef, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-lg shadow-md overflow-hidden text-center"
          >
            <img
              src={chef.img}
              alt={chef.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h3 className="font-semibold text-lg">{chef.name}</h3>
              <p className="text-gray-600">Expert in preparing delicious meals.</p>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
