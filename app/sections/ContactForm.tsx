'use client';

import { motion } from 'framer-motion';
import { FaInstagram, FaTiktok } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';

const ContactSection = () => {
     return (
          <section className="bg-black text-white py-16 px-6 max-w-7xl mx-auto rounded-md" id='contact'>
               <div className="flex flex-col md:flex-row gap-10">
                    {/* Left Side */}
                    <motion.div
                         initial={{ opacity: 0, y: 40 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ duration: 0.8 }}
                         viewport={{ once: true }}
                         className="md:w-1/2 space-y-4"
                    >
                         <span className="inline-block px-3 py-1 rounded-full text-sm font-medium mb-4" style={{ background: "#28282C", color: "white" }}>
                              Contact
                         </span>
                         <h2 className="text-4xl font-bold">Get in touch</h2>
                         <p className="text-gray-300">
                              For any inquiries or to explore your vision further, we invite you to contact our
                              professional team using the details provided below.
                         </p>

                         <div className="space-y-2 text-gray-400 text-sm">
                              <p><strong className="text-white">Office</strong>  150 Old Park Ln, London W1K 1QZ</p>
                              <p><strong className="text-white">Email</strong>  hello@refit.com</p>
                              <p><strong className="text-white">Telephone</strong>  07716 534984</p>
                         </div>

                         <hr className="my-4 border-gray-700" />

                         <p className="text-white font-semibold text-sm">Follow Us</p>
                         <div className="flex space-x-4 text-xl text-gray-400 mt-2">
                              <a href="#" aria-label="Instagram" className="hover:text-white transition">
                                   <FaInstagram />
                              </a>
                              <a href="#" aria-label="TikTok" className="hover:text-white transition">
                                   <FaTiktok />
                              </a>
                              <a href="#" aria-label="Twitter/X" className="hover:text-white transition">
                                   <FaXTwitter />
                              </a>
                         </div>
                    </motion.div>

                    {/* Right Side - Form */}
                    <motion.form
                         initial={{ opacity: 0, y: 40 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ duration: 0.8, delay: 0.2 }}
                         viewport={{ once: true }}
                         className="md:w-1/2 bg-white p-6 rounded-md text-black space-y-4"
                    >
                         <div>
                              <label htmlFor="name" className="block mb-1 font-semibold">Name*</label>
                              <input
                                   id="name"
                                   type="text"
                                   placeholder="John Smith"
                                   className="w-full border border-gray-300 rounded px-3 py-2"
                                   required
                              />
                         </div>

                         <div>
                              <label htmlFor="email" className="block mb-1 font-semibold">Email*</label>
                              <input
                                   id="email"
                                   type="email"
                                   placeholder="johnsmith@gmail.com"
                                   className="w-full border border-gray-300 rounded px-3 py-2"
                                   required
                              />
                         </div>

                         <div>
                              <label htmlFor="phone" className="block mb-1 font-semibold">Phone Number</label>
                              <input
                                   id="phone"
                                   type="tel"
                                   placeholder="+44789123456"
                                   className="w-full border border-gray-300 rounded px-3 py-2"
                              />
                         </div>

                         <div>
                              <label htmlFor="message" className="block mb-1 font-semibold">Message*</label>
                              <textarea
                                   id="message"
                                   placeholder="Hello, I'd like to enquire about"
                                   className="w-full border border-gray-300 rounded px-3 py-2 resize-none h-24"
                                   required
                              />
                         </div>

                         <button
                              type="submit"
                              disabled
                              className="w-full bg-black text-white py-3 rounded hover:bg-gray-400 transition"
                         >
                              Send message
                         </button>
                    </motion.form>
               </div>
          </section>
     );
};

export default ContactSection;
