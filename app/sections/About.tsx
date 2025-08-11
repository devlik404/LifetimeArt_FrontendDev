// app/sections/About.tsx
"use client";

import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/pagination";

const stats = [
  {
    value: "8",
    label: "Years experience",
    desc: "Improving homes with expert craftsmanship for years",
  },
  {
    value: "26",
    label: "Projects completed",
    desc: "Over 250 successful projects delivered with quality and care",
  },
  {
    value: "30",
    label: "Skilled Tradespeople",
    desc: "Our team of 30 experts ensure top-quality results",
  },
  {
    value: "100%",
    label: "Client satisfaction",
    desc: "All of our clients are satisfied with our work and service",
  },
];

const images = [
  "/image1.jpg",
  "/bathroom.png",
  "/kitchen.jpg",
  "/ekternal.png",
  "/loft.png",
  "/extension.png",
];

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Title + Description */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="inline-block text-sm font-medium text-white bg-black px-4 py-1 rounded-full border border-gray-300 mb-4"
            >
              About us
            </motion.p>


            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-4xl font-bold max-w-xl"
            >
              Home Improvement Specialists
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-gray-600 max-w-3xl leading-relaxed"
          >
            Welcome to LifetimeArt, your trusted home improvement experts,
            dedicated to transforming homes with precision and care. With years
            of experience in building kitchens, bathrooms, garages, and more,
            we take pride in delivering top-quality craftsmanship and a seamless
            customer experience. Our mission is to bring your vision to life while
            ensuring clear communication and expert guidance at every step.
            Let’s create a home you’ll love!
          </motion.p>
        </div>
        {/* All screen carousel (desktop & mobile) */}
        <div className="mb-16">
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={16}
            loop={true}
            autoplay={{
              delay: 4000,
              disableOnInteraction: false,
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              320: { slidesPerView: 1.2 },
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 5 },
            }}
          >
            {images.map((src, i) => (
              <SwiperSlide key={i}>
                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                  className="overflow-hidden rounded-lg"
                >
                  <img
                    src={src}
                    alt={`About image ${i + 1}`}
                    className="w-full h-[240px] md:h-[320px] object-cover"
                  />
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center border-t border-gray-200 pt-10">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.2 }}
              viewport={{ once: true }}
            >
              <h3 className="text-4xl font-bold">{stat.value}</h3>
              <p className="font-medium mt-1">{stat.label}</p>
              <p className="text-sm text-gray-600 mt-1">{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
