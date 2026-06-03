'use client';

import React, { useEffect, useState } from 'react';
import { RxCross2 } from "react-icons/rx";
import { FaChevronDown } from "react-icons/fa";
import { IoMenu } from "react-icons/io5";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 md:px-6">

          {/* LOGO */}
          <div className="flex items-center gap-3 cursor-pointer">
            <img
              src="/r1.jpeg"
              alt="logo"
              className="  object-cover shadow-md"
            />

          
          </div>

          {/* DESKTOP NAV */}
          <nav className="hidden items-center gap-8 md:flex">

            {[
              <a href="/" key="home">
                Home
              </a>,
              <a href="/About_us" key="about">
                About
              </a>,
              <a href="/Accreditations_affiliation" key="accreditation">
                Accreditations & Affiliation
              </a>, 
              <a href="/career_placement" key="placement">
                Career Placement
              </a>,
            
              <a href="/contact" key="contact">
                Contact
              </a>
            ].map((item, i) => (
              <a
                key={i}
                className={`group relative cursor-pointer text-sm font-medium transition ${
                  scrolled
                    ? "text-slate-700 hover:text-blue-600"
                    : "text-white hover:text-blue-300"
                }`}
              >
                {item}

                <span className="absolute -bottom-1 left-0 h-[2px] w-0 rounded-full bg-blue-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}

            {/* DROPDOWN */}
            <div
              className="relative"
              onMouseEnter={() => setDropdown(true)}
              onMouseLeave={() => setDropdown(false)}
            >
              <button
                className={`flex items-center gap-2 text-sm font-medium transition ${
                  scrolled
                    ? "text-slate-700 hover:text-blue-600"
                    : "text-white hover:text-blue-300"
                }`}
              >
                Courses

                <FaChevronDown
                  size={12}
                  className={`transition duration-300 ${
                    dropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* MENU */}
              <div
                className={`absolute left-0 top-12 w-56 overflow-hidden rounded-2xl border border-white/20 bg-white/90 backdrop-blur-xl shadow-2xl transition-all duration-300 ${
                  dropdown
                    ? "visible translate-y-0 opacity-100"
                    : "invisible translate-y-3 opacity-0"
                }`}
              >
                {[
                  "GP Rating",
                  "CDC Course",
                  "STCW Training",
                  "Marine Engineering"
                ].map((course, i) => (
                  <p
                    key={i}
                    className="cursor-pointer px-5 py-3 text-sm text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
                  >
                    {course}
                  </p>
                ))}
              </div>
            </div>

            {/* CTA BUTTON */}
            <button className="rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg transition hover:scale-105 hover:shadow-blue-500/30">
              Apply Now
            </button>

          </nav>

          {/* MOBILE BUTTON */}
          <button
            onClick={() => setIsOpen(true)}
            className={`text-3xl transition md:hidden ${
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
          <div className="flex items-center justify-between border-b border-slate-200 px-5 py-5">

            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Navigation
              </h2>

              <p className="text-sm text-slate-500">
                Explore menu
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="rounded-full p-2 transition hover:bg-slate-100"
            >
              <RxCross2 size={22} />
            </button>
          </div>

          {/* LINKS */}
          <div className="flex flex-col gap-1 p-5">

            {[
              "Home",
              "Accreditation",
              "Placement",
              "About",
              "Contact"
            ].map((item, i) => (
              <a
                key={i}
                className="rounded-xl px-4 py-3 text-slate-700 transition hover:bg-blue-50 hover:text-blue-600"
              >
                {item}
              </a>
            ))}

            {/* MOBILE DROPDOWN */}
            <div className="mt-2 rounded-2xl border border-slate-200">

              <button
                onClick={() => setDropdown(!dropdown)}
                className="flex w-full items-center justify-between px-4 py-3 font-medium text-slate-700"
              >
                Courses

                <FaChevronDown
                  size={12}
                  className={`transition ${
                    dropdown ? "rotate-180" : ""
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  dropdown
                    ? "max-h-60 opacity-100"
                    : "max-h-0 opacity-0"
                }`}
              >
                <div className="flex flex-col gap-1 px-3 pb-3">

                  {[
                    "GP Rating",
                    "CDC Course",
                    "STCW Training",
                    "Marine Engineering"
                  ].map((course, i) => (
                    <p
                      key={i}
                      className="rounded-lg px-3 py-2 text-sm text-slate-600 transition hover:bg-slate-100"
                    >
                      {course}
                    </p>
                  ))}

                </div>
              </div>
            </div>

            {/* CTA */}
            <button className="mt-6 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 py-3 font-semibold text-white shadow-lg transition hover:scale-[1.02]">
              Apply Now
            </button>

          </div>
        </div>
      </div>
    </>
  );
}

export default Header;