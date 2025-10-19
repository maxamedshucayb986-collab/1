import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero3() {
  const [selectedDish, setSelectedDish] = useState(null);

  const dishes = [
    {
      id: 1,
      name: "Grilled Chicken",
      price: "$12.99",
      img: "https://i.pinimg.com/736x/c3/82/53/c3825394eb2358a2b708810eb668a0c7.jpg",
      description: "Juicy grilled chicken served with seasonal vegetables and special sauce.",
    },
    {
      id: 2,
      name: "Italian Pasta",
      price: "$9.49",
      img: "https://i.pinimg.com/1200x/68/4c/a1/684ca1498560c84097bebc3805da551b.jpg",
      description: "Classic Italian pasta tossed in creamy tomato sauce with fresh basil.",
    },
    {
      id: 3,
      name: "Fresh Salad",
      price: "$7.99",
      img: "https://i.pinimg.com/736x/6e/03/53/6e035330aa29714274443e571152f577.jpg",
      description: "Crisp lettuce, cherry tomatoes, cucumbers, and our homemade dressing.",
    },
  ];

  const handleOrderClick = (dish) => {
    setSelectedDish(dish);
    setTimeout(() => setSelectedDish(null), 3000); // tooltip disappears after 3s
  };

  return (
    <section className="py-20 bg-gray-50">
      <motion.h2
        className="text-4xl font-bold text-center text-gray-800 mb-12"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        Our <span className="text-orange-600">Featured Dishes</span>
      </motion.h2>

      <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 px-6">
        {dishes.map((dish, index) => (
          <motion.div
            key={dish.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden cursor-pointer relative"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            whileHover={{ scale: 1.05, boxShadow: "0px 20px 40px rgba(0,0,0,0.2)" }}
          >
            <img
              src={dish.img}
              alt={dish.name}
              className="w-full h-64 object-cover"
            />
            <div className="p-6 text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{dish.name}</h3>
              <p className="text-orange-600 font-bold mb-3">{dish.price}</p>
              <p className="text-gray-600 mb-4">{dish.description}</p>
              <motion.button
                whileHover={{ scale: 1.1, backgroundColor: "#D97706" }}
                whileTap={{ scale: 0.95 }}
                onClick={() => handleOrderClick(dish)}
                className="bg-orange-600 hover:bg-orange-700 text-white px-5 py-2 rounded-full font-medium transition duration-300"
              >
                Order Now
              </motion.button>

              {/* Tooltip / Confirmation */}
              <AnimatePresence>
                {selectedDish?.id === dish.id && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-2 rounded-full text-sm shadow-md"
                  >
                    Added {dish.name} to your order!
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
