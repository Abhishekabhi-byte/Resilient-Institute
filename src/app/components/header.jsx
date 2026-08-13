'use client';

import React, { useEffect, useState } from 'react';
import { RxCross2 } from "react-icons/rx";
import { IoMenu } from "react-icons/io5";
import { FaUserCircle } from "react-icons/fa";
import { usePathname, useRouter } from 'next/navigation';

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState(null);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  // ✅ Set mounted state to true after component mounts
  useEffect(() => {
    setIsMounted(true);
  }, []);

  // ✅ Function to load user data from localStorage
  const loadUserData = () => {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('userData');
      if (user) {
        setIsAuthenticated(true);
        setUserData(JSON.parse(user));
        
        // Check if we need to auto-open the dropdown
        const shouldOpenDropdown = localStorage.getItem('openProfileDropdown');
        if (shouldOpenDropdown === 'true') {
          setIsDropdownOpen(true);
          // Remove the flag after opening
          localStorage.removeItem('openProfileDropdown');
          
          // Auto-close after 5 seconds
          setTimeout(() => {
            setIsDropdownOpen(false);
          }, 5000);
        }
        return true;
      } else {
        setIsAuthenticated(false);
        setUserData(null);
        return false;
      }
    }
    return false;
  };

  // ✅ Check authentication status on mount AND listen for changes
  useEffect(() => {
    // Initial load
    loadUserData();

    // ✅ Listen for auth state changes (from login/signup)
    const handleAuthChange = () => {
      loadUserData();
    };

    window.addEventListener('authStateChange', handleAuthChange);

    // ✅ Also listen for storage changes (for multi-tab support)
    const handleStorageChange = (e) => {
      if (e.key === 'userData' || e.key === 'authToken') {
        loadUserData();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('authStateChange', handleAuthChange);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (isDropdownOpen) {
        // Check if click is inside dropdown
        const dropdown = document.querySelector('.dropdown-menu');
        const button = document.querySelector('.dropdown-button');
        if (dropdown && !dropdown.contains(event.target) && button && !button.contains(event.target)) {
          setIsDropdownOpen(false);
        }
      }
    };

    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isDropdownOpen]);

  // Handle Apply Now click
  const handleApplyNow = () => {
    setIsOpen(false);
    if (isAuthenticated) {
      router.push('/Apply_now');
    } else {
      router.push('/Signup');
    }
  };

  // Handle Signup/Login click
  const handleSignup = () => {
    setIsOpen(false);
    if (isAuthenticated) {
      router.push('/profile');
    } else {
      router.push('/Signup');
    }
  };

  // Handle Logout
  const handleLogout = () => {
    if (confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('userData');
      localStorage.removeItem('authToken');
      localStorage.removeItem('openProfileDropdown');
      setIsAuthenticated(false);
      setUserData(null);
      setIsDropdownOpen(false);
      // ✅ Dispatch event to notify other components
      window.dispatchEvent(new Event('authStateChange'));
      router.push('/');
    }
  };

  // Handle Profile click
  const handleProfileClick = () => {
    setIsDropdownOpen(false);
    router.push('/profile');
  };

  // Toggle dropdown
  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  // Check if a path is active
  const isActive = (path) => {
    if (path === '/') {
      return pathname === '/';
    }
    return pathname?.startsWith(path);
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

  // ✅ Don't render anything on the server to prevent hydration mismatch
  if (!isMounted) {
    return (
      <header className="fixed top-0 left-0 z-50 w-full transition-all duration-300 bg-transparent">
        <div className="mx-auto flex h-16 sm:h-18 md:h-20 max-w-7xl items-center justify-between px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer flex-shrink-0">
            <img
              src="/Resilient-logo.png"
              alt="logo"
              className="h-10 w-full sm:h-12 sm:w-full md:h-14 md:w-full object-cover shadow-md rounded-lg"
            />
          </div>
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8">
            {navItems.map((item, i) => (
              <span key={i} className="text-xs xl:text-sm font-medium text-white whitespace-nowrap">
                {item.name}
              </span>
            ))}
            <div className="flex items-center gap-2 xl:gap-3">
              <span className="flex items-center gap-1.5 xl:gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-3 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-semibold text-white shadow-lg">
                <FaUserCircle className="text-base xl:text-xl" />
                <span>Signup</span>
              </span>
              <span className="rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-3 xl:px-5 py-2 xl:py-2.5 text-xs xl:text-sm font-semibold text-white shadow-lg">
                Apply Now
              </span>
            </div>
          </nav>
          <nav className="hidden md:flex lg:hidden items-center gap-3 xl:gap-4">
            {navItems.slice(0, 3).map((item, i) => (
              <span key={i} className="text-xs font-medium text-white whitespace-nowrap">
                {item.name}
              </span>
            ))}
            <div className="flex items-center gap-2">
              <span className="rounded-full bg-gradient-to-r from-green-500 to-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                Apply
              </span>
            </div>
          </nav>
          <span className="text-2xl sm:text-3xl transition md:hidden text-white">
            <IoMenu />
          </span>
        </div>
      </header>
    );
  }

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

          {/* LOGO */}
          <div className="flex items-center gap-2 sm:gap-3 cursor-pointer flex-shrink-0">
            <img
              src="/Resilient-logo.png"
              alt="logo"
              className="h-10 w-full sm:h-12 sm:w-full md:h-14 md:w-full object-cover shadow-md rounded-lg"
              onClick={() => router.push('/')}
            />
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-8">
            {navItems.map((item, i) => {
              const active = isActive(item.path);
              return (
                <a
                  key={i}
                  href={item.path}
                  className={`group relative text-xs xl:text-sm font-medium transition whitespace-nowrap ${
                    active 
                      ? "text-blue-600" 
                      : scrolled
                        ? "text-slate-700 hover:text-blue-600"
                        : "text-white hover:text-blue-300"
                  }`}
                >
                  {item.name}
                  <span 
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-blue-500 transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`} 
                  />
                </a>
              );
            })}

            <div className="flex items-center gap-2 xl:gap-3">
              {isAuthenticated ? (
                // User Profile Dropdown
                <div className="relative">
                  <button
                    onClick={toggleDropdown}
                    className="dropdown-button flex items-center gap-2 focus:outline-none"
                  >
                    <div className="flex items-center gap-1.5 bg-blue-50 px-3 py-1.5 rounded-full hover:bg-blue-100 transition-colors">
                      <div className="w-7 h-7 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold text-xs">
                        {userData?.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                      </div>
                      <span className="text-sm font-medium text-gray-700">
                        {userData?.name?.split(' ')[0] || 'User'}
                      </span>
                      <svg
                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                          isDropdownOpen ? 'rotate-180' : ''
                        }`}
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {/* Dropdown Menu */}
                  {isDropdownOpen && (
                    <div className="dropdown-menu absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-100 py-1 z-50 animate-slideDown">
                      {/* User Info */}
                      <div className="px-4 py-3 border-b border-gray-100">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
                            {userData?.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-gray-900 truncate">
                              {userData?.name || 'User'}
                            </p>
                            <p className="text-xs text-gray-500 truncate">
                              {userData?.email || 'user@example.com'}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <button
                        onClick={handleProfileClick}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-colors"
                      >
                        <FaUserCircle className="w-4 h-4" />
                        <span>My Profile</span>
                      </button>

                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 transition-colors border-t border-gray-100"
                      >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                        </svg>
                        <span>Logout</span>
                      </button>
                    </div>
                  )}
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

          {/* TABLET NAV */}
          <nav className="hidden md:flex lg:hidden items-center gap-3 xl:gap-4">
            {navItems.slice(0, 3).map((item, i) => {
              const active = isActive(item.path);
              return (
                <a
                  key={i}
                  href={item.path}
                  className={`group relative text-xs font-medium transition whitespace-nowrap ${
                    active 
                      ? "text-blue-600" 
                      : scrolled
                        ? "text-slate-700 hover:text-blue-600"
                        : "text-white hover:text-blue-300"
                  }`}
                >
                  {item.name}
                  <span 
                    className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-blue-500 transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`} 
                  />
                </a>
              );
            })}
            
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
                <div className="w-9 h-9 rounded-full bg-gradient-to-r from-blue-500 to-indigo-500 flex items-center justify-center text-white font-semibold text-sm">
                  {userData?.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-700">
                    {userData?.name || 'User'}
                  </p>
                  <p className="text-xs text-gray-500">
                    {userData?.email || 'user@example.com'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* LINKS */}
          <div className="flex flex-col gap-1 p-4 sm:p-5 overflow-y-auto max-h-[calc(100vh-120px)]">
            {mobileNavItems.map((item, i) => {
              const active = isActive(item.path);
              return (
                <a
                  key={i}
                  href={item.path}
                  className={`rounded-xl px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base transition ${
                    active 
                      ? "bg-blue-50 text-blue-600 font-semibold" 
                      : "text-slate-700 hover:bg-blue-50 hover:text-blue-600"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {item.name}
                  {active && (
                    <span className="ml-2 text-xs text-blue-600">●</span>
                  )}
                </a>
              );
            })}

            {/* CTA Buttons */}
            <div className="mt-4 sm:mt-6 flex flex-col gap-2 sm:gap-3">
              <button 
                onClick={handleApplyNow}
                className="rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 py-2.5 sm:py-3 font-semibold text-sm sm:text-base text-white shadow-lg transition hover:scale-[1.02]"
              >
                Apply Now
              </button>
              
              {isAuthenticated ? (
                <>
                  <button 
                    onClick={() => {
                      setIsOpen(false);
                      router.push('/profile');
                    }}
                    className="rounded-xl border-2 border-blue-600 py-2.5 sm:py-3 font-semibold text-sm sm:text-base text-blue-600 transition hover:bg-blue-50"
                  >
                    My Profile
                  </button>
                  <button 
                    onClick={() => {
                      setIsOpen(false);
                      handleLogout();
                    }}
                    className="rounded-xl border-2 border-red-500 py-2.5 sm:py-3 font-semibold text-sm sm:text-base text-red-500 transition hover:bg-red-50"
                  >
                    Logout
                  </button>
                </>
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

      {/* Add CSS Animation */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  );
}

export default Header;