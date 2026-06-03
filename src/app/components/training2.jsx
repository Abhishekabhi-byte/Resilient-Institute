import Image from "next/image";
import React from "react";

function Training2() {
  return (
    <section className="w-full py-10 px-4 md:px-10 bg-gradient-to-b from-gray-50 to-white">

      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">

        {/* LEFT HERO CARD */}
        <div className="lg:col-span-2 relative rounded-3xl overflow-hidden shadow-2xl group">

          <Image
            src="/c1.avif"
            alt="curriculum"
            width={1200}
            height={800}
            className="w-full h-[420px] md:h-[520px] object-cover group-hover:scale-105 transition duration-700"
          />

          {/* dark cinematic overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>

          {/* content */}
          <div className="absolute inset-0 flex flex-col justify-end md:justify-center px-6 md:px-14 py-10 text-white">

            <div className="mb-4">
              <span className="bg-blue-600/90 backdrop-blur px-4 py-1 text-xs md:text-sm rounded-full">
                Certified Curriculum
              </span>
            </div>

            <h2 className="text-2xl md:text-4xl font-bold leading-tight max-w-xl">
              Hydraulic Technician Certificate Program
            </h2>

            <p className="mt-4 text-gray-200 max-w-lg text-sm md:text-base leading-relaxed">
              A fully structured industrial training program designed to transform
              students into skilled hydraulic professionals with real-world exposure,
              practical labs, and industry-driven learning.
            </p>

            {/* highlight tags */}
            <div className="flex flex-wrap gap-2 mt-6">

              <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs">
                Hands-on Training
              </span>

              <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs">
                Industry Certified
              </span>

              <span className="px-3 py-1 bg-white/10 border border-white/20 rounded-full text-xs">
                100% Practical
              </span>

            </div>

          </div>

        </div>

        {/* RIGHT INFO PANEL */}
        <div className="relative rounded-3xl p-6 bg-gradient-to-b from-blue-950 via-blue-900 to-blue-950 shadow-2xl text-white">

          <h3 className="text-xl font-bold mb-6 border-b border-white/20 pb-3">
            Program Highlights
          </h3>

          <ul className="space-y-5">

            {[
              "One year full-time professional course",
              "Eligibility: 10+2 / ITI background",
              "Approved by IISSSC (NCVET / NSQF)",
              "Certified by industry standards",
              "Recognized by PARKER HANNIFIN INDIA PVT. LTD",
              "Designed for hydraulic industry careers",
            ].map((item, index) => (
              <li key={index} className="flex gap-3 group">

                {/* animated bullet */}
                <span className="mt-2 w-2.5 h-2.5 rounded-full bg-blue-400 group-hover:scale-150 transition"></span>

                <p className="text-sm md:text-[15px] text-gray-200 group-hover:text-white transition leading-relaxed">
                  {item}
                </p>

              </li>
            ))}

          </ul>

          {/* bottom badge */}
          <div className="mt-8 p-4 rounded-2xl bg-white/5 border border-white/10">
            <p className="text-xs text-gray-300">
              🚀 Designed for real industrial career growth in hydraulics & automation systems
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Training2;