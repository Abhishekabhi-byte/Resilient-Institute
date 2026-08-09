"use client"
import React from 'react';
import { motion } from "framer-motion";

import { 
  Target, 
  Rocket, 
  Heart, 
  Award, 
  Quote, 
  ChevronLeft, 
  ChevronRight, 
  ExternalLink 
  
} from 'lucide-react';

import {
  IoSettingsSharp,
  IoSchool,
  IoBarChart,
  IoPeople,
} from "react-icons/io5";

export default function AboutUs() {
  const corePrinciples = [
    {
      number: "1",
      title: "Our Vision",
      icon: <Target className="w-6 h-6 text-blue-600" />,
      text: "To be the most sought-after provider of Hydraulics education and training empowering learners to innovate and shape the future.",
      bg: "from-blue-50 to-indigo-50"
    },
    {
      number: "2",
      title: "Our Mission",
      icon: <Rocket className="w-6 h-6 text-emerald-600" />,
      text: "To provide accessible high-quality industry relevant technical education and training in Hydraulics to develop industry-ready professionals.",
      bg: "from-emerald-50 to-teal-50"
    },
    {
      number: "3",
      title: "Our Core Values",
      icon: <Heart className="w-6 h-6 text-rose-600" />,
      text: "We are committed to lifelong learning, ensuring every student thrives.",
      bg: "from-rose-50 to-orange-50"
    }
  ];

  return (
    <div className="bg-white text-slate-900 antialiased min-h-screen">
      
      {/* Hero Header Context Banner */}
      <section className="relative bg-slate-900 text-white overflow-hidden pt-40 py-24 px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900" />
        <div className="relative max-w-5xl mx-auto text-center">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-bold bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-500/20">
            Get To Know Us
          </span>
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-5xl font-black tracking-tight">
            About Resilient Institute <br className="hidden sm:inline" /> of Hydraulics
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto font-light text-justify">
            An institution built on the strong foundation of vision, dedication, and a commitment to absolute excellence in technical education.
          </p>
        </div>
      </section>

      {/* Dynamic Vision, Mission & Values Slider/Grid Layout */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {corePrinciples.map((item) => (
            <div 
              key={item.number} 
              className={`bg-gradient-to-br ${item.bg} p-8 rounded-2xl shadow-xl border border-white flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1`}
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                    {item.icon}
                  </div>
                  <span className="text-4xl font-black opacity-20 text-slate-900 group-hover:opacity-40 transition-opacity">
                    0{item.number}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-700 text-sm  text-justify leading-relaxed">{item.text}</p>
              </div>
              
              {/* Pagination Mimic Bar indicating 1-2-3 */}
              <div className="mt-8 pt-4 border-t border-slate-900/5 flex items-center gap-1">
                {[1, 2, 3].map((idx) => (
                  <span 
                    key={idx} 
                    className={`h-1 rounded-full transition-all duration-300 ${Number(item.number) === idx ? 'w-6 bg-slate-900' : 'w-2 bg-slate-300'}`} 
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Mock Navigation controls just below the grid block */}
        <div className="flex justify-center items-center gap-4 mt-6 text-slate-400 text-xs font-semibold">
        </div>
      </section>

      {/* Global Accreditations & Recognitions Bar */}
      <section className="max-w-5xl mx-auto py-14 px-4 text-center">
        <p className="text-xl uppercase tracking-widest font-bold text-slate-400 mb-6">Approved & Industry Recognized By</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-3xl mx-auto">
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3 text-left">
              <Award className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">IISSSC Approved</h4>
                <p className="text-xs text-slate-500">Indian Iron & Steel Sector Skill Council</p>
              </div>
            </div>
          </div>
          <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100">
            <div className="flex items-center gap-3 text-left">
              <Award className="w-5 h-5 text-blue-600 flex-shrink-0" />
              <div>
                <h4 className="text-sm font-bold text-slate-900">Parker Hannifin, USA</h4>
                <p className="text-xs text-slate-500">Recognized by Global Pioneers in Hydraulics</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder & Chairman Segment */}
      <section className="bg-slate-50 py-20 px-4 sm:px-6 lg:px-8 border-y border-slate-100">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Asymmetric Image/Card Placement */}
          <div className="lg:col-span-5 relative">
            <div className="relative bg-gradient-to-b from-slate-800 to-slate-950 text-white rounded-3xl shadow-xl overflow-hidden aspect-[4/5] flex flex-col justify-between p-8 border border-slate-800">
              {/* Note: Drop real image asset URL in the background div below if preferred */}
              <div className="absolute inset-0  bg-cover bg-center" style={{ backgroundImage: `url('../Founder.png')` }} />
              
              <Quote className="w-12 h-12 text-blue-400 opacity-30 relative z-10" />
              
              <div className="relative z-10 mt-auto">
                <h4 className="text-2xl font-bold tracking-tight">Shri R. A. Agarwal</h4>
                <p className="text-blue-400 text-xs font-semibold tracking-wider uppercase mt-1">Founder & Chairman</p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
                  Resilient Institute of Hydraulics, Jamshedpur
                </div>
              </div>
            </div>
          </div>

          {/* Statement Text */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-wider block">Leadership Insights</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Founder & Chairman’s Message</h2>
            <div className="h-1 w-20 bg-blue-600 rounded" />
            
                        <p className="text-slate-600 text-md leading-relaxed text-justify">
It gives me great pride and satisfaction to welcome you to Resilient Institute of Hydraulics, Jamshedpur — an Institution built on the strong foundation of vision, dedication, and a commitment to excellence in technical education. This organisation is geared to achieve the phenomenal growth and success attributed to providing solutions and ease of doing business to the customers.            </p>
            <p className="text-slate-600 text-md leading-relaxed">
                             When we established this Institute, our goal was clear: 
                             <strong className="text-slate-900 text-justify">“To create a platform where young minds could be empowered with knowledge, skills, and values to succeed in a competitive world”.
                               </strong>
                             We envisioned an Institution that not only imparts quality education but also fosters innovation, creativity, and ethical responsibility. We focus on the growth of young minds of this nation towards a unique “Learn and Earn” experience.                                     .      Education, in my view, is the most powerful tool for transformation. At Resilient Institute of Hydraulics, we strive to go beyond conventional teaching by encouraging practical learning, industry exposure, and research-driven thinking. 
                              </p>
                              <p className=' text-justify'>  Our aim is to produce not just technicians and professionals, but responsible citizens who contribute positively to society. With modern infrastructure, experienced faculty, and a learner-centric approach, we remain committed to maintaining the highest standards in education.</p>
            

            
            <div className="bg-white p-4 rounded-xl border border-slate-200 inline-block text-xs font-medium text-slate-700">
              💡 <span className="font-bold text-slate-900 text-justify">Chairman's Creed:</span> Dream big, work hard, and uphold integrity, discipline, and perseverance.
            </div>
          </div>

        </div>
      </section>

      {/* Principal Segment */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Statement Text First on Desktop */}
          <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
            <span className="text-emerald-600 text-xs font-bold uppercase tracking-wider block">Academic Excellence</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">Principal’s Message</h2>
            <div className="h-1 w-20 bg-emerald-600 rounded" />
            
            <p className="text-slate-500 font-medium text-lg leading-relaxed pt-2 text-justify">
Resilient Institute of Hydraulics is approved by Indian Iron & Steel Sector Skill Council (IISSSC) and recognized by Parker Hannifin, USA., Pioneer in the field of Hydraulics.       </p>
            <p className="text-slate-600 text-md leading-relaxed text-justify">
These recognitions reflect our commitment to maintaining high standards of education, infrastructure, and academic delivery. At our Institute, we emphasize not only technical proficiency but also development of leadership qualities, communication skills, and a strong sense of responsibility. Through modern laboratories, experienced faculty, industry collaborations, and co-curricular activities, we ensure our students are well-prepared to face real-world challenges .
             </p>
            <p className="text-slate-600 text-md leading-relaxed text-justify">
I encourage every student to take full advantage of the opportunities provided, stay curious, and work diligently towards achieving their goals. Together, let us build a future driven by knowledge, innovation, and integrity.
            </p>

            <div className="pt-4 flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-slate-100 text-slate-700 font-medium text-xs">
                Modern Labs
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-slate-100 text-slate-700 font-medium text-xs">
                Expert Faculty
              </span>
              <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-md bg-slate-100 text-slate-700 font-medium text-xs">
                Co-Curricular Growth
              </span>
            </div>
          </div>

          {/* Asymmetric Profile Frame */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative">
            <div className="absolute inset-0 bg-emerald-600 rounded-3xl transform -rotate-3 scale-102 opacity-10" />
            <div className="relative bg-gradient-to-b from-slate-800 to-slate-950 text-white rounded-3xl shadow-xl overflow-hidden aspect-[4/5] flex flex-col justify-between p-8 border border-slate-800">
              {/* Note: Drop real image asset URL in the background div below if preferred */}
              <div className="absolute inset-0 opacity-40 mix-blend-overlay bg-cover bg-center" />
              
              <Quote className="w-12 h-12 text-emerald-400 opacity-30 relative z-10" />



<div className="space-y-4 relative z-10">

  <motion.div
    className="flex items-center mt-10 gap-4"
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6 }}
    viewport={{ once: true }}
  >
    <div className="w-10 h-10 rounded-full bg-[#0A2E73] flex items-center justify-center">
      <IoSettingsSharp className="text-white text-lg" />
    </div>

    <h5 className="font-extrabold uppercase text-lg">
      Industry Standard Equipment
    </h5>
  </motion.div>

  <motion.div
    className="flex items-center gap-4"
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.2 }}
    viewport={{ once: true }}
  >
    <div className="w-10 h-10 rounded-full bg-[#0A2E73] flex items-center justify-center">
      <IoSchool className="text-white text-lg" />
    </div>

    <h5 className="font-extrabold uppercase text-lg">
      Practical Learning
    </h5>
  </motion.div>

  <motion.div
    className="flex items-center gap-4"
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.4 }}
    viewport={{ once: true }}
  >
    <div className="w-10 h-10 rounded-full bg-[#0A2E73] flex items-center justify-center">
      <IoBarChart className="text-white text-lg" />
    </div>

    <h5 className="font-extrabold uppercase text-lg">
      Skill Development
    </h5>
  </motion.div>

  <motion.div
    className="flex items-center gap-4"
    initial={{ opacity: 0, x: -60 }}
    whileInView={{ opacity: 1, x: 0 }}
    transition={{ duration: 0.6, delay: 0.6 }}
    viewport={{ once: true }}
  >
    <div className="w-10 h-10 rounded-full bg-[#0A2E73] flex items-center justify-center">
      <IoPeople className="text-white text-lg" />
    </div>

    <h5 className="font-extrabold uppercase text-lg">
      Expert Guidance
    </h5>
  </motion.div>

</div>
              <div className="relative z-10 mt-auto">
                <h4 className="text-2xl text-blue-300 font-bold tracking-tight">Mr. Purushottam Das Mundhra</h4>
                <p className="text-emerald-400 text-xs font-semibold tracking-wider uppercase mt-1">Principal</p>
                <div className="mt-4 pt-4 border-t border-slate-800 text-xs text-slate-400">
                  Resilient Institute of Hydraulics, Jamshedpur
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Footer Closing CTA Block */}
      <section className="bg-slate-900 text-white py-16 px-4 text-center relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold">JOIN NOW AND SHAPE YOUR FUTURE</h3>
          <p className="text-slate-400 text-sm mt-3 max-w-xl mx-auto text-justify"> Join an institution dedicated to Hydarulic Training, active industry pipelines, and immersive technical execution. </p>
          <button className="mt-8 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl inline-flex items-center gap-2 transition-colors shadow-lg">
            <a href='/Course'>Explore Programs</a> <ExternalLink className="w-4 h-4" />
          </button>
        </div>
      </section>

    </div>
  );
}