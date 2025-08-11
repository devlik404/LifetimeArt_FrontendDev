"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X } from "lucide-react";

const services = [
  {
    title: "Kitchens",
    image: "/kitchen.jpg",
    icon: "/icons/iconKitchen.png",
    description:
      "At LifetimeArt, we design and build stunning kitchens tailored to your style and needs. Whether you’re after a sleek modern space or a classic, timeless look, our expert team delivers high-quality craftsmanship, functionality, and attention to detail to create the heart of your home.",
  },
  {
    title: "Loft Conversions",
    icon: "/icons/iconLoft.png",
    image: "/loft.png",
    description:
      "Transform your unused loft space into a beautiful, functional area. We specialize in creating loft conversions that add value, comfort, and space to your home.",
  },
  {
    title: "Bathrooms",
    icon: "/icons/iconBatchroom.png",
    image: "/bathroom.png",
    description:
      "From luxurious spa-like bathrooms to sleek, modern designs, we provide complete bathroom renovation services tailored to your preferences.",
  },
  {
    title: "Extensions",
    icon: "/icons/iconExtension.png",
    image: "/extension.png",
    description:
      "Expand your living space with our expertly designed and built home extensions, perfectly blending with your existing style.",
  },
  {
    title: "Restorations",
    icon: "/icons/iconRestoration.png",
    image: "/restoration.png",
    description:
      "Preserve the charm of your property with our professional restoration services, bringing old spaces back to life.",
  },
  {
    title: "External Works",
    icon: "/icons/iconeksternal.png",
    image: "/ekternal.png",
    description:
      "From driveways to outdoor living areas, we deliver high-quality external works to enhance your home's curb appeal.",
  },
];

export default function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isManual, setIsManual] = useState(false);

  // Auto scroll 
  useEffect(() => {
    // if (window.innerWidth < 1024) return; 

    // if (!isManual) {
    //   const interval = setInterval(() => {
    //     setActiveIndex((prev) => (prev + 1) % services.length);
    //   }, 4000); 
    //   return () => clearInterval(interval);
    // }
  }, [isManual]);

  const handleClick = (i: any, isActive: any) => {
    setIsManual(true);
    setActiveIndex(isActive ? 0 : i);
  };

  return (
    <section className="py-20" style={{ backgroundColor: "#FAFAFA" }} id="services">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 bg-black text-amber-50 rounded-full text-sm font-medium mb-4">
            Services
          </span>
          <h2 className="text-4xl font-bold mb-2">What we do</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find out which one of our services fit the needs of your project
          </p>
        </motion.div>

        {/* Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Image */}
          <div className="flex justify-center">
            <AnimatePresence mode="wait">
              {activeIndex !== null && (
                <motion.img
                  key={services[activeIndex].image}
                  src={services[activeIndex].image}
                  alt={services[activeIndex].title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-lg shadow-md w-full max-w-md object-cover"
                />
              )}
            </AnimatePresence>
          </div>

          {/* Accordion */}
          <div className="space-y-4">
            {services.map((service, i) => {
              const isActive = activeIndex === i;
              return (
                <div
                  key={service.title}
                  className="border-b border-gray-200 pb-3"
                >
                  {/* Header */}
                  <button
                    className="w-full flex items-center justify-between text-left group"
                    onClick={() => handleClick(i, isActive)}
                  >
                    <div className="flex items-center gap-3">
                      {service.icon && (
                        <img
                          src={service.icon}
                          alt={service.title}
                          className="w-5 h-5 object-contain"
                        />
                      )}
                      <span className="text-lg font-semibold group-hover:text-blue-500 transition-colors">
                        {service.title}
                      </span>
                    </div>
                    <motion.div
                      animate={{ rotate: isActive ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      {isActive ? <X size={20} /> : <ChevronDown size={20} />}
                    </motion.div>
                  </button>

                  {/* Description */}
                  <AnimatePresence>
                    {isActive && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        transition={{ duration: 0.3 }}
                        className="mt-3 text-gray-600 text-sm leading-relaxed"
                      >
                        {service.description}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
