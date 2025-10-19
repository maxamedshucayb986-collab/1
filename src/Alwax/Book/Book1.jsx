import React, { useState } from "react";
import { motion } from "framer-motion";

export default function BookingHero1() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    time: "",
    people: "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Table booked successfully!");
    setForm({ name: "", phone: "", time: "", people: "" });
  };

  return (
    <section className="flex flex-col md:flex-row items-center justify-between p-8 bg-yellow-50 rounded-lg shadow-md">

      {/* Hero Image */}
      <motion.img
        src="/booking-hero.jpg"
        alt="Booking Hero"
        className="w-full md:w-1/2 h-80 md:h-96 object-cover rounded-lg mt-6 md:mt-0"
        initial={{ opacity: 0, x: -100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
      />

      {/* Booking Form */}
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, x: 100 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 1 }}
        className="space-y-4 md:w-1/2 md:pl-10 bg-white p-6 rounded-lg shadow-md"
      >
        <h2 className="text-3xl font-bold mb-4 text-yellow-700">Book a Table</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="tel"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="time"
          name="time"
          placeholder="Time"
          value={form.time}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />
        <input
          type="number"
          name="people"
          placeholder="Number of People"
          value={form.people}
          onChange={handleChange}
          className="w-full p-2 border border-gray-300 rounded"
          required
        />

        <motion.button
          whileHover={{ scale: 1.05 }}
          className="w-full px-4 py-2 bg-red-500 text-white rounded-lg mt-2"
        >
          Book Now
        </motion.button>
      </motion.form>

    </section>
  );
}
