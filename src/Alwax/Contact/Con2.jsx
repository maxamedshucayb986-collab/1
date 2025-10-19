import React from "react";
import { motion } from "framer-motion";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";

export default function ContactHero2() {
  return (
    <section className="p-8 bg-green-50 rounded-lg shadow-md mt-10">
      <h2 className="text-3xl font-bold mb-6 text-green-700 text-center">Find Us & Follow Us</h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Google Map */}
        <motion.div
          className="md:w-2/3 h-80"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <iframe
            title="restaurant-location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3875.566831!2d47.9759!3d2.0469!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMsKwMDInMDcuMCJOIDQ3wrA1NSc0Mi4yIkU!5e0!3m2!1sen!2sso!4v1600000000000!5m2!1sen!2sso"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </motion.div>

        {/* Social Media */}
        <motion.div
          className="md:w-1/3 flex flex-col items-center justify-center space-y-4"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-gray-700 text-center">Follow us on social media:</p>
          <div className="flex gap-4 text-2xl text-green-700">
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaFacebook />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer">
              <FaTwitter />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
