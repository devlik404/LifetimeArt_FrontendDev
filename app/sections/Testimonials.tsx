'use client';

import { motion } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import 'swiper/css';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/laura.png',
  },
  {
    id: 2,
    name: 'Emily Carter',
    text: 'Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!',
    rating: 5,
    avatar: '/rachel.png',
  },
  {
    id: 3,
    name: 'Emily Carter',
    text: 'Refit transformed our outdoor space with a beautiful garden path. The work was completed on time, and the finish is excellent. A great team to work with!',
    rating: 5,
    avatar: '/rachel.png',
  },
  {
    id: 4,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 5,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 6,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 7,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 8,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 9,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 10,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 11,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
    {
    id: 14,
    name: 'Emily Carter',
    text: 'I couldn’t be happier with my loft conversion. The attention to detail quality of work were outstanding. Refit made the whole process smooth and stress-free!',
    rating: 5,
    avatar: '/michael.png',
  },
];
const ScrollRow = ({ direction = 'left' }: { direction?: 'left' | 'right' }) => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrame: number;
    const speed = 0.5;

    const scroll = () => {
      if (direction === 'left') {
        container.scrollLeft += speed;
        if (container.scrollLeft >= container.scrollWidth / 2) {
          container.scrollLeft = 0;
        }
      } else {
        container.scrollLeft -= speed;
        if (container.scrollLeft <= 0) {
          container.scrollLeft = container.scrollWidth / 2;
        }
      }
      animationFrame = requestAnimationFrame(scroll);
    };

    animationFrame = requestAnimationFrame(scroll);
    return () => cancelAnimationFrame(animationFrame);
  }, [direction]);

  const duplicated = [...testimonials, ...testimonials];

  return (
    <div ref={containerRef} className="overflow-hidden " >
      <div className="flex w-max gap-6 px-2">
        {duplicated.map((t, idx) => (
          <div
            key={idx}
            className={`min-w-[280px] max-w-sm p-4 rounded-lg shadow flex-shrink-0 ${
              idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'
            }`}
          >
            <div className="text-yellow-500 mb-1">{'★'.repeat(t.rating)}</div>
            <p className="text-sm text-gray-800 mb-4 ">{t.text}</p>
            <div className="flex items-center gap-2 mt-auto">
              <Image
                src={t.avatar}
                alt={t.name}
                width={32}
                height={32}
                className="rounded-full object-cover"
              />
              <span className="text-sm font-semibold text-gray-900">{t.name}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SwiperTestimonials = () => {
  return (
    <div className="block md:hidden">
      <Swiper
        modules={[Pagination, Autoplay]}
        pagination={{ clickable: true }}
        autoplay={{ delay: 4000, disableOnInteraction: false }}
        loop={true}
        spaceBetween={24}
        slidesPerView={1}
        className="pb-8"
      >
        {testimonials.map((t, idx) => (
          <SwiperSlide key={t.id}>
            <div
              className={`max-w-sm mx-auto p-4 rounded-lg shadow ${
                idx % 2 === 0 ? 'bg-white' : 'bg-gray-100'
              }`}
            >
              <div className="text-yellow-500 mb-1">{'★'.repeat(t.rating)}</div>
              <p className="text-sm text-gray-800 mb-4">{t.text}</p>
              <div className="flex items-center gap-2 mt-auto mb-4">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  width={32}
                  height={32}
                  className="rounded-full object-cover"
                />
                <span className="text-sm font-semibold text-gray-900">{t.name}</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

const Testimonials = () => {
  return (
    <section className="py-16 " style={{ backgroundColor: "#FAFAFA" }} id='testimonials'>
      {/* Section Title + Animation */}
      <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
     
      <span className="inline-block px-3 py-1 bg-black text-white rounded-full text-sm font-medium mb-4">
       Testimonials
          </span>
          <h2 className="text-4xl font-bold mb-2">Hear from our clients</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
         Hear from our happy clients about their experience working with Refit and the quality of our craftsmanship
          </p>
      </motion.div>

      {/* Mobile Swiper */}
      <SwiperTestimonials />

      {/* Desktop Marquee */}
      <div className="hidden md:block">
        <ScrollRow direction="left" />
        <div className="h-6" />
        <ScrollRow direction="right" />
      </div>
    </section>
  );
};

export default Testimonials;
