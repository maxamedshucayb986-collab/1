import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Ummulkhair",
    img: "/customer1.jpg",
    review: "Booking a table was so easy and the food was amazing!",
  },
  {
    name: "Mohamed",
    img: "/customer2.jpg",
    review: "Excellent service and a cozy environment. Highly recommended!",
  },
  {
    name: "Amina",
    img: "/customer3.jpg",
    review: "We had a wonderful dining experience. Friendly staff!",
  },
];

export default function BookingHero3() {
  return (
    <section className="p-8 bg-purple-50 rounded-lg shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-purple-700 text-center">
        Customer Reviews
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {testimonials.map((customer, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-lg shadow-md p-4 text-center"
          >
            <img
              src={customer.img}
              alt={customer.name}
              className="w-24 h-24 mx-auto rounded-full object-cover mb-4"
            />
            <h3 className="font-semibold">{customer.name}</h3>
            <p className="text-gray-600 mt-2">{customer.review}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
