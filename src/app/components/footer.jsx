'use client';
import Image from 'next/image';
import Link from 'next/link';
import React, { useEffect, useState } from 'react';
import { CiCircleChevUp } from "react-icons/ci";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaFacebookF, FaTwitter, FaLinkedinIn, FaYoutube, FaInstagram } from "react-icons/fa";

function Footer() {
  const [showTop, setShowTop] = useState(false);
  
  useEffect(() => {
    const handleScroll = () => {
      setShowTop(window.scrollY > 200);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Scroll to top
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Navigation items matching Header
  const navItems = [
    { name: "About", path: "/About_us" },
    { name: "Accreditations & Affiliation", path: "/Accreditations_affiliation" },
    { name: "Career Placement", path: "/career_placement" },
    { name: "Course", path: "/Course" },
    { name: "Enquiry", path: "/Contact_us" },
  ];

  return (
    <>
      <footer className="bg-[#061B3A] text-white px-4 sm:px-6 md:px-10 lg:px-16 py-8 md:py-12">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          
          {/* LOGO + DESCRIPTION */}
          <div className="col-span-1 sm:col-span-2 lg:col-span-1">
            <Link href="/" className="inline-block cursor-pointer">
              <div className="bg-white inline-block rounded-md p-2 mb-4 hover:scale-105 transition-transform duration-300">
                <Image
                  src="/Resilient-logo.png"
                  alt="Resilient Institute of Hydraulics Logo"
                  width={180}
                  height={60}
                  className="w-[140px] sm:w-[160px] md:w-[180px] h-auto"
                  priority
                />
              </div>
            </Link>

            <p className="text-gray-300 leading-relaxed text-justify text-sm sm:text-base">
              Resilient Institute of Hydraulics empowers young minds through practical learning, industry exposure, innovation, 
              and skills, preparing students to become skilled professionals and responsible citizens.
            </p>
          </div>

          {/* QUICK LINKS - Matching Header Navigation */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-center text-blue-400">Quick Links</h3>
            <ul className="space-y-2.5 text-center text-gray-300">
              {navItems.map((item, index) => (
                <li key={index}>
                  <Link 
                    href={item.path} 
                    className="hover:text-blue-400 transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* CONTACT INFO */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-400">Contact Us</h3>
            <ul className="space-y-3.5 text-gray-300">
              <li className="flex items-start gap-3">
                <FaPhoneAlt className="text-blue-400 mt-1 flex-shrink-0" />
               <a href='tel:+919155042902' > <span>+91 9155042902
                  <br />
+91 9155094902</span></a>
              </li>
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-blue-400 mt-1 flex-shrink-0" />
                <span className="break-all"><a href="mailto:resilient.institute@resilientts.in">resilient.institute@resilientts.in</a></span>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-blue-400 mt-1 text-justify flex-shrink-0" />
                <span>Head Office: Plot No. M50 (P), Phase IV,
Adityapur Industrial Area,
Gamharia, Jamshedpur - 832108</span>
              </li>
            </ul>
          </div>

          {/* SOCIAL MEDIA */}
          <div>
            <h3 className="font-semibold text-lg mb-4 text-blue-400">Follow Us</h3>
            <div className="flex flex-wrap gap-3">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-600/20 hover:bg-blue-600 p-3 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Facebook"
              >
                <FaFacebookF className="text-white text-lg" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-sky-500/20 hover:bg-sky-500 p-3 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Twitter"
              >
                <FaTwitter className="text-white text-lg" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-blue-700/20 hover:bg-blue-700 p-3 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="LinkedIn"
              >
                <FaLinkedinIn className="text-white text-lg" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-red-600/20 hover:bg-red-600 p-3 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="YouTube"
              >
                <FaYoutube className="text-white text-lg" />
              </a>
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-pink-600/20 hover:bg-pink-600 p-3 rounded-full transition-all duration-300 hover:scale-110"
                aria-label="Instagram"
              >
                <FaInstagram className="text-white text-lg" />
              </a>
            </div>
          </div>

        </div>

        {/* BOTTOM LINE - Flex Layout */}
        <div className="border-t border-gray-600/50 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-gray-400 text-sm">
          <p className="text-center sm:text-left">
            Copyright © 2026 | Resilient Institute Of Hydraulics | All rights reserved
          </p>
          <p className="text-center sm:text-right">
            Designed by <span className="text-blue-400 font-medium"> <a href='https://venturingdigitally.com/'>Venturing Digitally </a> </span>
          </p>
        </div>

        {/* Scroll To Top Button */}
        {showTop && (
          <button
            onClick={scrollToTop}
            className="fixed bottom-5 right-5 bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-50"
            aria-label="Scroll to top"
          >
            <CiCircleChevUp size={24} />
          </button>
        )}
      </footer>
    </>
  );
}

export default Footer;