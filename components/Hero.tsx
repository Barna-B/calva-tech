"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      className="
        min-h-screen
        flex
        items-center
        justify-center
        px-6
        bg-cover
        bg-center
        relative
      "
      style={{
        backgroundImage: "url('/images/hero.jpg')",
      }}
    >

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/70"></div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}

        className="
          relative
          z-10
          text-center
          max-w-4xl
          text-white
        "
      >
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Building Smart Digital Solutions
        </h1>

        <p className="text-lg md:text-2xl text-gray-300 mb-8">
          Helping businesses and organizations grow through
          innovative web design and technology.
        </p>

        <button className="bg-blue-600 px-8 py-4 rounded-xl hover:scale-105 transition">
          Get Started
        </button>
      </motion.div>
    </section>
  );
}