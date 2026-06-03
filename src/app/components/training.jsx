import Image from "next/image";
import React from "react";

function Training() {
  return (
    <section className="bg-gradient-to-b from-yellow-50 to-white py-16 px-4 md:px-16">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

        {/* LEFT SIDE */}
        <div className="space-y-6">

          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-blue-700 mb-4">
              CORPORATE TRAININGS
            </h2>

            <p className="font-semibold text-gray-700 text-justify">
              Enhance your team's expertise with professional hands-on training programs in Industrial Hydraulics.
            </p>
          </div>

          {/* LIST */}
          <ul className="space-y-4">

            {[
              "Basic Industrial Hydraulics - 03 Days",
              "Advanced Industrial Hydraulics - 05 Days",
              "Hydraulics Fluids - 02 Days",
              "Troubleshooting Hydraulics - 03 Days",
            ].map((item, index) => (
              <li key={index} className="flex items-start gap-3 group">

                <span className="w-3 h-3 mt-2 bg-blue-600 rounded-full group-hover:scale-125 transition"></span>

                <p className="text-gray-700 font-medium group-hover:text-blue-600 transition">
                  {item}
                </p>

              </li>
            ))}

          </ul>

        </div>

        {/* RIGHT SIDE GRID */}
        <div className="grid grid-cols-2 gap-3">

          {[
            "/i1.jpg",
            "/i2.avif",
            "/ar1.avif",
            "/is1.jpg",
          ].map((img, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl shadow-md group"
            >
              <Image
                src={img}
                alt={`training-${index}`}
                width={500}
                height={500}
                className="w-full h-[180px] object-cover group-hover:scale-110 transition duration-500"
              />

              {/* overlay */}
              <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition"></div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Training;