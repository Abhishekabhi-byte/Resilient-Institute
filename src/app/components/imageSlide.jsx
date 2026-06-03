"use client";

import { useState, useEffect } from "react";

const imageSlide = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "/r4.jpg",
      badge: "Resilient Technical Solution Pvt. Ltd",
      title: "Premium Hydraulic Manufacturing",
      description:
        "Hands-on Learning for Modern Hydraulic & Industrial Automation Systems",
    },
    {
      id: 2,
      image: "/r6.jpg",
      badge: "Resilient Technical Solution Pvt. Ltd",
      title: "Manufacturing You Can Trust",
      description:
        "Transforming Technical Knowledge into Industrial Expertise",
    },

    {
      id: 3,
      image: "/ar1.avif",
      badge: "Resilient Technical Solution Pvt. Ltd",
      title: "Manufacturing You Can Trust",
      description:
        "Transforming Technical Knowledge into Industrial Expertise",
    },
  ];

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full h-[90vh] overflow-hidden">

      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-all duration-700 ease-in-out ${
            index === currentSlide
              ? "opacity-100 scale-100"
              : "opacity-0 scale-105"
          }`}
        >
          {/* Background */}
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${slide.image})` }}
          />

          {/* Dark Overlay */}
          <div className="absolute inset-0 bg-black/50"></div>

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">

            <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm mb-4">
              {slide.badge}
            </span>

            <h1 className="text-white text-3xl md:text-5xl font-bold max-w-3xl">
              {slide.title}
            </h1>

            <p className="text-gray-200 mt-4 max-w-xl">
              {slide.description}
            </p>

          </div>
        </div>
      ))}

      {/* Navigation Buttons */}
      <button
        onClick={prevSlide}
        className="absolute left-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full"
      >
        ❮
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-5 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/40 text-white p-3 rounded-full"
      >
        ❯
      </button>

      {/* Dots */}
      <div className="absolute bottom-6 w-full flex justify-center gap-2">
        {slides.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition ${
              index === currentSlide ? "bg-white" : "bg-white/40"
            }`}
          />
        ))}
      </div>

    </section>
  );
};

export default imageSlide;