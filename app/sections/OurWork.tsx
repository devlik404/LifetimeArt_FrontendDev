"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const works = [
  {
    title: "Modern kitchen refit",
    description:
      "This kitchen transformation brought sleek, modern design and enhanced  functionality to our client’s home. We installed custom cabinetry, high-quality worktops, and state-of-the-art appliances, creating a stylish yet practical space perfect for cooking and entertaining. With attention to every detail, we delivered a kitchen that balances aesthetics and usability.",
    image: "/kitchen.jpg",
    quote:
      "“LifetimeArt completely transformed our kitchen, making it both beautiful and highly functional. The craftsmanship was outstanding, and the team was professional and communicative throughout. We couldn’t be happier with the result!”",
    tags: ["Kitchen", "Interior Design"],
    author: { name: "Rachel Morgan", avatar: "/rachel.png" },
    dark: false,
  },
  {
    title: "External garden path build",
    description:
      "Our team designed and built a durable, visually appealing garden path to enhance the outdoor space. Using premium materials, we created a seamless walkway that blends naturally with the landscape, providing both functionality and aesthetic charm. The result is a stylish, well-crafted path that elevates the overall garden design",
    image: "/garden.png",
    quote:
      "“The team at LifetimeArt did an amazing job on our garden path. It’s sturdy, looks fantastic, and has completely transformed our outdoor space. They listened to our vision and delivered exactly what we wanted—highly recommended!”",
    tags: ["Landscape", "Outdoor"],
    author: { name: "Sarah Brown", avatar: "/laura.png" },
    dark: true,
  },
  {
    title: "Bathroom renovation",
    description:
      "We revitalized this bathroom with a fresh, modern design, incorporating high-end tiling, sleek fixtures, and efficient lighting. The layout was optimized to maximize space, creating a luxurious and relaxing atmosphere. The final result is a beautifully crafted bathroom that enhances both comfort and functionality.",
    image: "/bathroom.png",
    quote:
      "“LifetimeArt completely transformed our kitchen, making it both beautiful and highly functional. The craftsmanship was outstanding, and the team was professional and communicative throughout. We couldn’t be happier with the result!”",
    tags: ["Bathroom", "Renovation"],
    author: { name: "Michael Turner", avatar: "/michael.png" },
    dark: false,
  },
];

export default function OurWork() {
  return (
    <section className="py-20 " id="our-work">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="inline-block px-3 py-1 bg-black text-white rounded-full text-sm font-medium mb-4">
            our work
          </span>
          <h2 className="text-4xl font-bold mb-2"> Get inspired by Our Work</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover some of our most recent projects and see how we bring our clients’ visions to life.
          </p>
        </motion.div>

        {/* Projects */}
        <div className="space-y-12">
          {works.map((work, i) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}

              className={`grid grid-cols-1 md:grid-cols-2 gap-8 items-center p-6 rounded-2xl shadow-md ${work.dark ? "bg-gray-900 text-white" : ""
                }`}
              style={!work.dark ? { backgroundColor: "#E9ECF2" } : {}}
            >
            
              <div
                className={`${i % 2 === 1 ? "md:order-2" : ""
                  } w-full aspect-[3/2] overflow-hidden rounded-lg relative`}
              >
                <Image
                  src={work.image}
                  alt={work.title}
                  fill
                  className="object-cover"
                />
              </div>


              {/* Content */}
              <div>
                <h3 className="text-2xl font-bold mb-2">{work.title}</h3>
                <p className={`mb-4 ${work.dark ? "text-gray-300" : "text-gray-600"}`}>
                  {work.description}
                </p>
                {/* Tags */}
                <div className="flex gap-2 mb-4">
                  {work.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`px-3 py-1 rounded-full text-sm font-medium ${work.dark
                          ? "bg-gray-800 text-gray-200"
                          : "bg-black text-gray-200"
                        }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {/* quotes */}
                <div className="">
                  <p className={`mb-6 italic text-sm leading-relaxed ${work.dark ? "text-gray-300" : "text-gray-700"}`}>
                    {work.quote}
                  </p>
                </div>
                {/* Author */}
                <div className="flex items-center gap-3">
                  <Image
                    src={work.author.avatar}
                    alt={work.author.name}
                    width={40}
                    height={40}
                    className="rounded-full"
                  />
                  <span className="text-sm">{work.author.name}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
