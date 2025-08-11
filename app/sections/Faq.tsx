'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';

const faqs = [
     {
          id: 1,
          question: 'What areas are you based in?',
          answer:
               'We primarily serve London and surrounding areas, but depending on the project, we may be able to travel further. Get in touch to discuss your location and project needs.',
     },
     {
          id: 2,
          question: 'How long does a typical project take?',
          answer: 'Project timelines vary depending on size and complexity. We’ll provide an estimated schedule during your consultation and keep you updated throughout the process.',
     },
     {
          id: 3,
          question: 'Do you offer free quotes?',
          answer: 'Yes, we offer free, no-obligation quotes. Our team will visit your property, assess your needs, and provide a detailed breakdown.',
     },
     {
          id: 4,
          question: 'Will I need planning permission for my project?',
          answer: 'This depends on the type and scope of your project. We can guide you through local regulations and help with applications if needed.',
     },
     {
          id: 5,
          question: 'Do you provide a guarantee for your work?',
          answer: 'Absolutely. All of our work is backed by a guarantee for quality and durability, giving you peace of mind.',
     },
     {
          id: 6,
          question: 'Can I stay in my home while the work is being done?',
          answer: 'In most cases, yes—though it may depend on the scope of work and areas affected. We’ll discuss options to minimise disruption.',
     },
     {
          id: 7,
          question: 'How do I get started with a project?',
          answer: 'Simply get in touch with our team. We’ll arrange a consultation, discuss your ideas, and prepare a tailored plan and quote.',
     },
];

const AccordionItem = ({
     faq,
     isOpen,
     onClick,
}: {
     faq: typeof faqs[0];
     isOpen: boolean;
     onClick: () => void;
}) => {
     return (
          <div className="border border-gray-300 rounded-md overflow-hidden">
               <button
                    className="flex justify-between w-full p-4 text-left text-gray-900 bg-white hover:bg-gray-50 focus:outline-none"
                    onClick={onClick}
                    aria-expanded={isOpen}
               >
                    <span className="font-semibold">{faq.question}</span>
                    <motion.span
                         animate={{ rotate: isOpen ? 45 : 0 }}
                         transition={{ duration: 0.3 }}
                         className="text-xl font-bold text-gray-500"
                         aria-hidden="true"
                    >
                         +
                    </motion.span>
               </button>
               {isOpen && (
                    <motion.div
                         layout
                         initial={{ opacity: 0 }}
                         animate={{ opacity: 1 }}
                         exit={{ opacity: 0 }}
                         transition={{ duration: 0.3 }}
                         className="p-4 bg-gray-50 text-gray-700"
                    >
                         {faq.answer}
                    </motion.div>
               )}

          </div>
     );
};

const FAQSection = () => {
     const [openId, setOpenId] = useState<number | null>(null);
     const router = useRouter();

     const handleToggle = (id: number) => {
          setOpenId(openId === id ? null : id);
     };

     return (
          <section className="max-w-7xl mx-auto px-6 py-16 " id='faqs'>
               <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left side: Title + Pill + Button */}
                    <div className="flex flex-col justify-between max-w-sm">
                         <motion.div
                              initial={{ opacity: 0, y: 20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              transition={{ duration: 0.7 }}
                              viewport={{ once: true }}

                         >
                              <span className="inline-block bg-gray-900 text-white text-xs font-semibold rounded-full px-3 py-1 mb-3 uppercase tracking-widest">
                                   FAQs
                              </span>
                              <h2 className="text-3xl font-bold text-gray-900 mb-3">
                                   Answering Your Questions
                              </h2>
                              <p className="text-gray-600">
                                   Got more questions? Send us your enquiry below.
                              </p>
                              <button
                                   onClick={() => router.push('/#contact')}
                                   className="inline-flex items-center gap-3 bg-gray-200 text-black font-medium py-2 pl-4 pr-2 rounded-full hover:bg-gray-300 transition mt-7"
                              >
                                   Get in touch
                                   <span className="bg-black rounded-full p-2 flex items-center justify-center">
                                        <svg
                                             xmlns="http://www.w3.org/2000/svg"
                                             className="w-4 h-4 text-white"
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
                                   </span>
                              </button>

                         </motion.div>


                    </div>
                    {/* Right side: Accordion */}
                    <div className="flex-1 space-y-4 max-w-3xl">
                         {faqs.map((faq) => (
                              <AccordionItem
                                   key={faq.id}
                                   faq={faq}
                                   isOpen={openId === faq.id}
                                   onClick={() => handleToggle(faq.id)}
                              />
                         ))}
                    </div>
               </div>
          </section>
     );
};

export default FAQSection;
