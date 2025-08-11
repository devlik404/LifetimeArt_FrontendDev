import Image from "next/image";

const Footer = () => {
     return (
          <footer className="bg-black text-gray-400 py-10 px-6 mt-4">
               <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between">
                    {/* Logo */}
                    <div className=" md:mb-0 flex gap-2 justify-center items-baseline ">
                         <Image
                              src="/Logo.svg"
                              alt="LifetimeArt Logo"
                              width={24}
                              height={24}
                         />

                         <h1 className="text-white font-bold text-2xl">LifetimeArt</h1>
                    </div>

                    {/* Quick Links */}
                    <div className="md:flex md:flex-col md:items-start">
                         <h2 className="text-white font-semibold text-lg mb-4">Quick links</h2>
                         <div className="grid grid-cols-2 gap-x-12 gap-y-2 text-sm">
                              <ul>
                                   <li className="mb-2">
                                        <a href="#about" className="hover:text-white transition">About us</a>
                                   </li>
                                   <li className="mb-2">
                                        <a href="#our-work" className="hover:text-white transition">Our work</a>
                                   </li>
                                   <li className="mb-2">
                                        <a href="#services" className="hover:text-white transition">Services</a>
                                   </li>
                              </ul>
                              <ul>
                                   <li className="mb-2">
                                        <a href="#testimonials" className="hover:text-white transition">Testimonials</a>
                                   </li>
                                   <li className="mb-2">
                                        <a href="#faqs" className="hover:text-white transition">FAQs</a>
                                   </li>
                                   <li className="mb-2">
                                        <a href="#contact" className="hover:text-white transition">Contact</a>
                                   </li>
                              </ul>
                         </div>
                    </div>
               </div>

               {/* Bottom copyright */}
               <div className="mt-12 border-t border-gray-800 pt-6 text-xs text-gray-500 text-center">
                    © 2025 LifetimeArt. All rights reserved.
               </div>
          </footer>
     );
};

export default Footer;
