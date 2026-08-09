'use client';

import React, { useEffect, useState } from 'react';
import { RxCross2 } from "react-icons/rx";
import { IoMenu } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);

  // Check authentication status on mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const user = localStorage.getItem('userData');
    if (token && user) {
      setIsAuthenticated(true);
      setUserData(JSON.parse(user));
    }
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Handle Apply Now click
  const handleApplyNow = () => {
    setIsOpen(false);
    
    // Check if user is authenticated
    if (isAuthenticated) {
      // If authenticated, scroll to registration form
      const registrationSection = document.getElementById('registration-form');
      if (registrationSection) {
        registrationSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        // If registration form not on page, navigate to apply page
        window.location.href = '/apply_now';
      }
    } else {
      // If not authenticated, scroll to signup section
      const signupSection = document.getElementById('signup-section');
      if (signupSection) {
        signupSection.scrollIntoView({ behavior: 'smooth' });
      } else {
        // If signup form not on page, navigate to signup page
        window.location.href = '/Signup';
      }
    }
  };

  // Handle Signup/Login click
  const handleSignup = () => {
    setIsOpen(false);
    if (isAuthenticated) {
      // If already logged in, show user profile or dashboard
      window.location.href = '/dashboard';
    } else {
      window.location.href = '/Signup';
    }
  };

  // Handle Logout
  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
    setUserData(null);
    window.location.href = '/';
  };

  // Navigation items
  const navItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/About_us" },
    { name: "Accreditations & Affiliation", path: "/Accreditations_affiliation" },
    { name: "Career Placement", path: "/career_placement" },
    { name: "Course", path: "/Course" },
    { name: "Enquiry", path: "/Contact_us" },
  ];

  const mobileNavItems = [
    { name: "Home", path: "/" },
    { name: "About", path: "/About_us" },
    { name: "Accreditations & Affiliation", path: "/Accreditations_affiliation" },
    { name: "Career Placement", path: "/career_placement" },
    { name: "Course", path: "/Course" },
    { name: "Enquiry", path: "/Contact_us" },
  ];

  return (
    <>
      {/* HEADER */}
      <header
        className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
          scrolled
            ? "bg-white/80 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.06)] border-b border-white/20"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-18 md:h-20 max-w-7xl items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8">

          {/* LOGO - Square */}
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer flex-shrink-0">
            <img
              src="/Resilient-logo.png"
              alt="logo"
              className="h-10 w-full sm:h-12 sm:w-full md:h-14 md:w-full object-cover shadow-md rounded-lg"
            />
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8">
            {navItems.map((item, i) => (
              <a
                key={i}
                href={item.path}
                className={`group relative text-xs xl:text-sm font-medium transition whitespace-nowrap ${
                  scrolled
                    ? "text-slate-700 hover:text-blue-600"
                    : "text-white hover:text-blue-300"
                }`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            <div className="flex items-center gap-2 xl:gap-3">
              {isAuthenticated ? (
                // Show user info when logged in
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-full">
                    <FaUserCircle className="text-blue-600 text-lg" />
                    <span className="text-sm font-medium text-gray-700">
                      {userData?.name || userData?.email}
                    </span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="rounded-full bg-red-500 px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-red-500/30"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                // Show Signup button when not logged in
                <button 
                  onClick={handleSignup}
                  className="flex items-center gap-1.5 xl:gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-blue-500/30"
                >
                  <FaUserCircle className="text-base xl:text-xl" />
                  <span>Signup</span>
                </button>
              )}

              {/* Apply Now Button */}
              <button 
                onClick={handleApplyNow}
                className="rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-3 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-green-500/30"
              >
                Apply Now
              </button>
            </div>
          </nav>

          {/* TABLET NAV (Medium screens) */}
          <nav className="hidden md:flex lg:hidden items-center gap-3 xl:gap-4">
            {navItems.slice(0, 3).map((item, i) => (
              <a
                key={i}
                href={item.path}
                className={`group relative text-xs font-medium transition whitespace-nowrap ${
                  scrolled
                    ? "text-slate-700 hover:text-blue-600"
                    : "text-white hover:text-blue-300"
                }`}
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleApplyNow}
                className="rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg transition hover:scale-105"
              >
                Apply
              </button>
            </div>
          </nav>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className={`text-2xl sm:text-3xl transition md:hidden ${
              scrolled ? "text-slate-900" : "text-white"
            }`}
          >
            <IoMenu />
          </button>
        </div>
      </header>

      {/* MOBILE MENU */}
      <div
        className={`fixed inset-0 z-[60] md:hidden transition ${
          isOpen ? "visible" : "invisible"
        }`}
      >
        {/* OVERLAY */}
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity duration-300 ${
            isOpen ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* DRAWER */}
        <div
          className={`absolute right-0 top-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          {/* TOP */}
          <div className="flex items-center justify-between border-b border-slate-200 px-4 sm:px-5 py-4 sm:py-5">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-slate-900">
                Navigation
              </h2>
              <p className="text-xs sm:text-sm text-slate-500">
                Explore menu
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-1.5 sm:p-2 transition hover:bg-slate-100"
            >
              <RxCross2 size={20} className="sm:w-[22px] sm:h-[22px]" />
            </button>
          </div>

          {/* USER INFO - Mobile */}
          {isAuthenticated && (
            <div className="px-4 sm:px-5 py-3 bg-blue-50 border-b border-blue-100">
              <div className="flex items-center gap-2">
                <FaUserCircle className="text-blue-600 text-xl" />
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    {userData?.name || userData?.email}
                  </p>
                  <p className="text-xs text-gray-500">Logged in</p>
                </div>
              </div>
            </div>
          )}

          {/* LINKS */}
          <div className="flex flex-col gap-1 p-4 sm:p-5 overflow-y-auto max-h-[calc(100vh-120px)]">
            {mobileNavItems.map((item, i) => (
              <a
                key={i}
                href={item.path}
                className="rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                onClick={() => setIsOpen(false)}
              >
                {item.name}
              </a>
            ))}

            {/* CTA Buttons */}
            <div className="mt-4 sm:mt-6 flex flex-col gap-2 sm:gap-3">
              <button 
                onClick={handleApplyNow}
                className="rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 py-2.5 sm:py-3 font-semibold text-sm sm:text-base text-white shadow-lg transition hover:scale-[1.02]"
              >
                Apply Now
              </button>
              
              {isAuthenticated ? (
                <button 
                  onClick={handleLogout}
                  className="rounded-xl border-2 border-red-500 py-2.5 sm:py-3 font-semibold text-sm sm:text-base text-red-500 transition hover:bg-red-50"
                >
                  Logout
                </button>
              ) : (
                <button 
                  onClick={handleSignup}
                  className="rounded-xl border-2 border-blue-600 py-2.5 sm:py-3 font-semibold text-sm sm:text-base text-blue-600 transition hover:bg-blue-50"
                >
                  Login / Signup
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Header;