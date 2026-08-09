'use client';

import { useState } from "react";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  Building2,
  MessageSquare,
} from "lucide-react";

export default function ContactUs() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);

    setTimeout(() => {
      setSubmitted(false);
    }, 3000);
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white lg:pt-40  py-24 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-full text-sm">
            <Building2 className="w-4 h-4" />
            Resilient Institute of Hydraulics
          </span>

          <h1 className="mt-6 text-4xl md:text-6xl font-black">
            Contact Our Team
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-blue-100">
            Have questions about admissions, training programs, placement
            support, or corporate training? We'd love to hear from you.
          </p>
        </div>
      </section>

      {/* Main Section */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left Side */}
          <div className="lg:col-span-5 space-y-6">
            <h2 className="text-3xl font-bold text-blue-900">
              Get In Touch
            </h2>

            <p className="text-gray-600">
              Reach out to our team for admissions, training programs,
              certification courses, and placement support.
            </p>

            <div className="space-y-5">
              <div className="flex gap-4 p-5 border rounded-xl">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <MapPin className="text-blue-600 w-5 h-5" />
                </div>

                <div>
                  <h3 className="font-semibold text-blue-900">
                    Address
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Plot No. M50 (P), Phase IV,
                    <br />
                    Adityapur Industrial Area,
                    <br />
                   Gamharia, Jamshedpur - 832108
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 border rounded-xl">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Phone className="text-blue-600 w-5 h-5" />
                </div>

                <div>
                  <h3 className="font-semibold text-blue-900">
                    Phone
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    +91 9155042902
                    <br />
                    +91 9155094902
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 border rounded-xl">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Mail className="text-blue-600 w-5 h-5" />
                </div>

                <div>
                  <h3 className="font-semibold text-blue-900">
                    Email
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    resilient.institute@resilientts.in
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-5 border rounded-xl">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Clock className="text-blue-600 w-5 h-5" />
                </div>

                <div>
                  <h3 className="font-semibold text-blue-900">
                    Working Hours
                  </h3>
                  <p className="text-sm text-gray-600 mt-1">
                    Monday - Saturday
                    <br />
                    9:00 AM - 6:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border shadow-xl rounded-2xl overflow-hidden">
              <div className="bg-blue-900 text-white p-6">
                <div className="flex items-center gap-3">
                  <MessageSquare />
                  <div>
                    <h3 className="font-bold text-lg">
                      Send Us A Message
                    </h3>
                    <p className="text-blue-200 text-sm">
                      Fill out the form and we'll contact you soon.
                    </p>
                  </div>
                </div>
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-6 md:p-8 space-y-5"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    required
                    className="border rounded-lg p-3 outline-none focus:border-blue-600"
                  />

                  <input
                    type="tel"
                    placeholder="Phone Number"
                    required
                    className="border rounded-lg p-3 outline-none focus:border-blue-600"
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="w-full border rounded-lg p-3 outline-none focus:border-blue-600"
                />

                <select className="w-full border rounded-lg p-3 outline-none focus:border-blue-600">
                  <option>Select Enquiry Type</option>
                  <option>Admission</option>
                  <option>Corporate Training</option>
                  <option>Placement Support</option>
                  <option>General Enquiry</option>
                </select>

                <textarea
                  rows="5"
                  placeholder="Write your message..."
                  required
                  className="w-full border rounded-lg p-3 outline-none focus:border-blue-600 resize-none"
                />

                {submitted ? (
                  <div className="bg-green-50 border border-green-200 text-green-700 p-4 rounded-lg">
                    Message sent successfully!
                  </div>
                ) : (
                  <button
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex justify-center items-center gap-2 transition"
                  >
                    Send Message
                    <Send className="w-4 h-4" />
                  </button>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="bg-gray-50 py-16 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-blue-900">
            Visit Our Campus
          </h2>

          <p className="text-gray-600 mt-3">
            Adityapur Industrial Area, Jamshedpur, Jharkhand
          </p>

          <div className="mt-8 rounded-xl overflow-hidden shadow-lg h-[400px]">
            <iframe
              title="Google Map"
              width="100%"
              height="100%"
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.850102043754!2d86.10319217509738!3d22.808017579324673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e51ad5c637b7%3A0xd3fd7434cd7737ff!2sResilient%20Institute%20of%20Hydraulics!5e0!3m2!1sen!2sin!4v1786168455624!5m2!1sen!2sin"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
