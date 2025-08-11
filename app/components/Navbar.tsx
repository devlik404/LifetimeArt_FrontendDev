"use client";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Image from 'next/image';


export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const links = ['About', 'Services', 'Our work', 'FAQs', 'Contact'];
  const [isScrolledPastAbout, setIsScrolledPastAbout] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const aboutSection = document.getElementById('about');
      if (!aboutSection) return;

      const aboutTop = aboutSection.getBoundingClientRect().top;
      if (aboutTop <= 0) {
        setIsScrolledPastAbout(true);
      } else {
        setIsScrolledPastAbout(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); 

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (

    <nav className={`fixed top-0 left-0 w-full z-50 bg-transparent ${isScrolledPastAbout ? ' text-black' : ' text-white'}`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-4">
        {/* Logo */}
        <div className="font-bold text-lg flex items-center gap-2">
          <Image
            src="/Logo.svg"
            alt="LifetimeArt Logo"
            width={24}
            height={24}
            className={`w-6 h-6 ${isScrolledPastAbout ? 'filter invert' : ''}`}
          />
          LifetimeArt
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {links.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase().replace(" ", "-")}`}
              className="hover:text-gray-300 transition"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="absolute top-0 left-0 w-full h-screen bg-black/50 backdrop-blur-sm md:hidden px-4 py-4">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="font-bold text-lg flex items-center gap-2">
                <Image
            src="/Logo.svg"
            alt="LifetimeArt Logo"
            width={24}
            height={24}
            className={`w-6 h-6 ${isScrolledPastAbout ? 'filter invert' : ''}`}
          />
          LifetimeArt
            </div>
            <button onClick={() => setIsOpen(false)}>
              <X size={28} />
            </button>
          </div>

          {/* Links */}
          <div className="mt-6 flex flex-col gap-4">
            {links.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="hover:text-gray-300 transition"
                onClick={() => setIsOpen(false)}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
