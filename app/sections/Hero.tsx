'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useRouter } from 'next/navigation';


export default function Hero() {
  const router = useRouter();

  return (
    <section className="relative w-full bg-[#0d0d0d] text-white" id="hero">
      {/* Desktop Layout */}
      <div className="hidden xl:grid grid-cols-2 min-h-screen items-center">
        {/* Left Content */}
        <div className="flex flex-col justify-center px-16">
          {/* Status Pill */}
          <motion.span
            className="bg-[#1E1E1E] px-3 py-1 rounded-full text-sm w-fit mb-6 flex items-center gap-2 text-gray-300"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <span className="w-3 h-3 rounded-full bg-white/20 border border-white" />
            Available for work
          </motion.span>

          {/* Headline */}
          <motion.h1
            className="text-5xl font-bold leading-tight mb-6 max-w-[520px]"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
          >
            Your trusted partner for quality home improvement
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            className="text-gray-300 mb-8 max-w-[480px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
          >
            LifetimeArt delivers expert home improvements, creating beautiful
            and functional spaces with quality craftsmanship.
          </motion.p>

          {/* CTA Button */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.5 }}
            whileHover={{ y: -2 }}
            onClick={() => router.push('/#our-work')}
            className="flex items-center gap-3 bg-white/20 backdrop-blur-md text-white px-6 py-3 font-medium rounded-full hover:bg-white/30 transition w-fit"
          >
            Work with us

            <motion.span
              whileHover={{ x: 4 }}
              // transition={{ type: 'tween', duration: 0.2 }}
              className="bg-white rounded-full p-2 flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 7l-10 10m0-10h10v10"
                />
              </svg>
            </motion.span>
          </motion.button>
        </div>

        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative w-full h-[700px] rounded-2xl overflow-hidden  mb-2"
        >
          <Image
            src="/hero.jpg"
            alt="Home improvement"
            fill
            className="object-cover"
            priority
          />
        </motion.div>

      </div>

      {/* Mobile Layout */}
      <div className="relative block xl:hidden">
        {/* Hero Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          <Image
            src="/hero.jpg"
            alt="Home improvement"
            width={1920}
            height={1080}
            className="w-full h-[600px] object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>

        {/* Text Overlay */}
        <div className="absolute top-1/2 -translate-y-1/2 left-6 max-w-lg">
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="mb-4 inline-block rounded-full bg-gray-800 px-3 py-1 text-sm text-white"
          >
            Available for work
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="mb-6 text-4xl font-bold leading-tight"
          >
            Your trusted partner
            <br /> for quality home improvement
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="mb-8 text-gray-300"
          >
            LifetimeArt delivers expert home improvements, creating beautiful
            and functional spaces with quality craftsmanship.
          </motion.p>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.4 }}
            whileHover={{ y: -2 }}
            className="inline-flex items-center gap-3 bg-white/20 backdrop-blur-md text-white font-medium py-2 pl-4 pr-2 rounded-full hover:bg-white/30 transition mt-7"
          >
            Work with us
            <motion.span
              whileHover={{ x: 4 }}
              transition={{ type: 'tween', duration: 0.2 }}
              className="bg-white rounded-full p-2 flex items-center justify-center"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-4 text-black"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M17 7l-10 10m0-10h10v10"
                />
              </svg>
            </motion.span>
          </motion.button>
        </div>
      </div>
    </section>
  );
}
