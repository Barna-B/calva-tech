"use client";

import { motion } from "framer-motion";
import { services } from "@/data/services";

export default function Services() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">

      {/* Background Blur Effects */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-blue-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500 opacity-20 blur-3xl rounded-full"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-6">
            Our Services
          </h2>

          <p className="text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Innovative digital solutions designed to help
            businesses and organizations grow online.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {services.map((service, index) => (
            <motion.div
              key={index}

              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}

              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}

              whileHover={{
                scale: 1.05,
                y: -10,
              }}

              className="
                backdrop-blur-lg
                bg-white/10
                dark:bg-white/5
                border border-white/20
                rounded-3xl
                p-8
                shadow-xl
                transition
              "
            >
             {/* Image */}
      <img
        src={service.image}
        alt={service.title}
        className="
          w-full
          h-56
          object-cover
        "
      />

      {/* Content */}
      <div className="p-8">
              <h3 className="text-2xl font-bold mb-4">
                {service.title}
              </h3>

              <p className="text-gray-700 dark:text-gray-300 leading-7">
                {service.description}
              </p>
      </div>
              
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}