import React from "react";

function AboutSection() {
  return (
    <section className="w-full bg-gray-100 py-10 px-4 md:px-10 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT CONTENT */}
        <div className="space-y-6">
          <div className="text-center md:text-left">
            <span className="inline-block px-4 py-1 text-sm bg-blue-100 text-blue-700 rounded-full mb-4 font-semibold">
              About Institute
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              Build Your Career in Hydraulic Technology
            </h2>
          </div>

          <div className="text-gray-700 leading-relaxed text-justify space-y-4">
            <p>
              Resilient Institute of Hydraulics is a training and technical development centre,
              dedicated to imparting knowledge and practical expertise in hydraulic systems and technologies.
            </p>

            <p>
              The institute focuses on delivering industry-oriented education, hands-on training,
              and skill development programs tailored to modern industrial sectors such as mining,
              steel, manufacturing and heavy engineering.
            </p>

            <p>
              With a commitment to excellence and innovation, we combine strong theoretical foundations
              with practical, real-world applications to prepare students, technicians, and engineers
              for successful careers in hydraulics and fluid power systems.
            </p>
          </div>

          {/* Stats or highlight */}
          <div className="flex flex-wrap gap-4 pt-4">
            <div className="bg-white shadow-md rounded-xl px-5 py-3 border border-gray-100 hover:shadow-lg transition-shadow">
              <p className="text-blue-600 font-bold text-lg">100% Practical</p>
              <p className="text-sm text-gray-500">Training Focus</p>
            </div>

            <div className="bg-white shadow-md rounded-xl px-5 py-3 border border-gray-100 hover:shadow-lg transition-shadow">
              <p className="text-blue-600 font-bold text-lg">Industry Ready</p>
              <p className="text-sm text-gray-500">Skill Development</p>
            </div>

            <div className="bg-white shadow-md rounded-xl px-5 py-3 border border-gray-100 hover:shadow-lg transition-shadow">
              <p className="text-blue-600 font-bold text-lg">Expert Guidance</p>
              <p className="text-sm text-gray-500">Professional Mentors</p>
            </div>
          </div>
        </div>

        {/* RIGHT VIDEO */}
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-black">
            <video
              className="w-full h-[300px] md:h-[450px] object-cover"
              controls
              poster="/video-poster.jpg" // Optional: Add a poster image
            >
              <source src="/v.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Decorative glow */}
          <div className="absolute -inset-2 bg-blue-500/20 blur-2xl rounded-3xl -z-10"></div>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;