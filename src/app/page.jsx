'use client';

import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Cpu,
  Award,
  Layers,
  Users,
  GraduationCap,
  BookOpen,
  MapPin,
  Phone,
  HelpCircle,
  Plus,
  Minus,
  Wrench,
  Clock,
  ArrowRight,
  Building,
  ShieldCheck,
  Briefcase,
  FileText,
  Download,
  MessageSquare,
  Send
} from 'lucide-react';

export default function page() {
  // Slider State
  const [currentSlide, setCurrentSlide] = useState(0);

  // Interactive Active Course Tab State
  const [activeTab, setActiveTab] = useState(0);

  // Accordion FAQ State (null means all closed)
  const [openFaq, setOpenFaq] = useState(0);

  // Contact Form State
  const [submitted, setSubmitted] = useState(false);

  const heroSlides = [
    {
      image: "/training.png",

      title: "Transforming Technical Knowledge",
      highlight: "Into Industrial Expertise",
      description: "Empowering Students, technicians and engineers into industry ready resources."
    },
    {
      image: "/home-training.png",

      title: "Empowering Ambitious Minds",
      highlight: "With Learn & Earn Ecosystems",
      description: "Bridge the absolute gap between standard technical academia and deployment-ready industrial field mechanics metrics."
    },
    {
      image: "/hyra-tool.png",

      title: "Mastering Heavy Machinery",
      highlight: "Via Real-Time Fluid Hydraulics",
      description: "Gain intense, hands-on mechanical exposure using state-of-the-art testing rigs tailored to international safety standard thresholds."
    },
    {
      image: "/resilient-teach.jpg",

      title: "Mastering Heavy Machinery",
      highlight: "Via Real-Time Fluid Hydraulics",
      description: "Gain intense, hands-on mechanical exposure using state-of-the-art testing rigs tailored to international safety standard thresholds."
    }
  ];

  // Auto-play interval for hero slider
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const nextSlide = () => setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  const prevSlide = () => setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    // Add your form submission logic here
    setTimeout(() => setSubmitted(false), 5000);
  };

  const valueProps = [
    {
      icon: <Layers className="w-6 h-6" />,
      title: "Rigorous Labs Focus",
      desc: "Step away from simple theoretical presentations. Learn by stripping, reconstructing, and configuring real hydraulic pump frameworks."
    },
    {
      icon: <Cpu className="w-6 h-6" />,
      title: "Automation Convergence",
      desc: "Understand how electro-Hydraulic components integrate directly into complex PLC frameworks and smart factory systems."
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Veteran Industry Mentorship",
      desc: "Be trained entirely by veteran field service engineers who carry decades of active deployment experience in heavy metallurgy sectors."
    }
  ];

  const programBullets = [
    "Comprehensive full-time professional Hydraulic industry certification.",
    "Targeted eligibility tracking: open for standard 10+2 / ITI & Diploma backgrounds.",
    "Fully approved IISSSC & recognized by Parker Hannifin, USA",
    "Guarantees specialized assistance in job placement."
  ];

  const corporateCourses = [
    {
      title: "Standard Training",
     
      decr: [
        {
          id: 1,
          title: "1. Basic Industrial Hydraulics",
          duration: "2 Days"
        },
         {
          id: 2,
          title: "2. Mobile Hydraulics",
          duration: "2 Days"
        },
         {
          id: 3,
          title: "3. Advanced Hydraulics(Proportional Technology)",
          duration: "2 Days"
        },

      ],
      icon: <Wrench className="w-5 h-5" />
    },
    {
      title: "Customised Training",
     
      decr: [
        {
          id: 1,
          title: "1. Hydraulic Pumps and Pump Controls",
          duration: "1 Days"
        },
         {
          id: 2,
          title: "2. Contamination Control",
          duration: "1 Days"
        },
         {
          id: 3,
          title: "3. Specific Equipment / Installation",
          duration: "1-2 Days"
        },

      ],
      icon: <Cpu className="w-5 h-5" />
      
      
    },

    
    {
      title: "Other Services Offered",
        decr: [
        {
          id: 1,
          title: "1. Consultancy related to setting up a Training Centre",
          duration: ""
        },
         {
          id: 2,
          title: "2. Competency assessment of Employee Skills in Hydraulics",
          duration: ""
        },
         

      ],
      icon: <Layers className="w-5 h-5" />
    },

  ];

  const features = [
    { label: "Practical Skill Development", sub: "" },
    { label: "Industry Relevant Training", sub: "" },
    { label: "Learn & Earn Scheme ", sub: "" },
    { label: "Expert Trainer", sub: "" },
    { label: "Modern Workshop Facilities", sub: "" },
    { label: "Career Oriented Learning", sub: "" },
  ];

  const faqs = [
    { q: "What sectors utilize these Hydraulic engineering skillsets?", a: "The course duration is one year, comprising classroom instruction, practical laboratory sessions, and hands-on industrial training." },
    { q: "Who can apply for this course?", a: "The course is open to candidates who have completed 10th, 12th, ITI, Diploma, or equivalent qualifications. Working professionals looking to enhance their Hydraulic maintenance skills and advance their careers are also encouraged to apply." },
    { q: "What subjects are covered in the course?", a: "1.Hydraulic Fundamentals 2.Hydraulic Components 3.Pumps, Valves, Cylinders, and Motors 4.Hydraulic Circuit Design and Reading 5.Hydraulic Troubleshooting 6.Preventive Maintenance 7.Industrial Safety 8.Pneumatic Basics 9.Hydraulic Power Units 10.Industrial Applications" },
    { q: "What skills will I learn?", a: "Students will learn to :-           1.Assemble Hydraulic circuits 2.Read Hydraulic schematics 3.Troubleshoot Hydraulic faults 4.Replace Hydraulic components 5.Perform preventive maintenance 6.Conduct pressure and flow testing 7.Follow industrial safety procedures" },
    { q: "Will I receive a certificate after completing the course?", a: "Yes. Students who successfully complete the course and pass the required assessments will receive a Course Completion Certificate from the institute." }
  ];

  return (
    <div className="bg-[#f8fafc] text-slate-900 min-h-screen  font-sans antialiased selection:bg-blue-600 selection:text-white overflow-x-hidden">

   {/* 1. HERO SLIDER SECTION */}
<section className="relative h-[90vh] min-h-[20px] bg-slate-150 text-white overflow-hidden">
  {heroSlides.map((slide, idx) => (
    <div
      key={idx}
      className={`absolute inset-0 transition-all duration-1000 ease-in-out ${idx === currentSlide ? 'opacity-100 scale-100 z-10' : 'opacity-0 scale-105 z-0 pointer-events-none'}`}
    >
      {/* Dynamic Background Image Layer - FIXED */}
      <div
        className="absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out"
        style={{
          backgroundImage: `url('${slide.image}')`,
          backgroundColor: '#494b4e', // Fallback color
          backgroundBlendMode: 'overlay', // This creates a subtle dark overlay
        }}
      />

      {/* Dark overlay with less opacity on left side */}
<div className="absolute inset-0 bg-gradient-to-r from-[#0a1628]/40 via-[#0a1628]/20 to-transparent" />


      {/* Slide Content Alignment */}
      <div className="relative max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8 z-20">
        <div className="max-w-3xl space-y-6">
          <h1 className="text-4xl sm:text-6xl lg:text-6xl font-black tracking-tight leading-[1.1] text-white">
            {slide.title} <br />
            <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
              {slide.highlight}
            </span>
          </h1>

          <p className="max-w-2xl text-slate-300 text-base sm:text-lg font-light leading-relaxed">
            {slide.description}
          </p>

          <div className="pt-6 flex flex-col sm:flex-row gap-4">
            <a href="Contact_us" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-900/30 transition-all hover:-translate-y-0.5">
              Enroll Instantly <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  ))}

  {/* Premium Slider Navigation Array Controls */}
  <div className="absolute bottom-10 left-0 right-0 z-30 px-4 sm:px-6 lg:px-8">
    <div className="max-w-7xl mx-auto flex justify-between items-center">

      {/* Status Indicator Bullets */}
      <div className="flex gap-3">
        {heroSlides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrentSlide(idx)}
            className={`h-2 rounded-full transition-all duration-500 ${idx === currentSlide ? 'w-12 bg-blue-500' : 'w-2 bg-white/20 hover:bg-white/40'}`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>

      {/* Directional Navigation Controls */}
      <div className="flex gap-3">
        <button onClick={prevSlide} className="p-3 rounded-xl bg-slate-900/60 text-white hover:bg-blue-600 transition-all border border-white/10 backdrop-blur-md group">
          <ChevronLeft className="w-5 h-5 group-hover:-translate-x-0.5 transition-transform" />
        </button>
        <button onClick={nextSlide} className="p-3 rounded-xl bg-slate-900/60 text-white hover:bg-blue-600 transition-all border border-white/10 backdrop-blur-md group">
          <ChevronRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
        </button>
      </div>

    </div>
  </div>
</section>



      {/* 3. CORE INSTITUTE PROFILE ABOUT SECTION */}
      <section id="about" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">

          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold uppercase tracking-wider text-blue-700 bg-blue-50 border border-blue-100">
              <Building className="w-3.5 h-3.5" /> About us
            </div>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 leading-tight">
              Transforming Talent into   <span className="text-blue-600">Hydraulic Engineers</span> Expertise.
            </h2>
            <p className="text-slate-600 text-base leading-relaxed text-justify">
              Resilient Institute of Hydraulics is a training and technical development center, dedicated to imparting knowledge and practical expertise in Hydraulic systems and technologies. The institute focuses on delivering industry-oriented education, hands-on training, and skill development programs tailored to the needs of modern industrial sectors such as mining, steel, manufacturing and heavy engineering.
            </p>
            <p className="text-slate-600 text-base leading-relaxed text-justify">
              With a commitment to excellence and innovation, we combine strong theoretical foundations with practical, real-world applications to prepare students, technicians, and engineers for successful careers in Hydraulic systems. <span className="text-slate-900 font-semibold ">Our mission is to develop a technically skilled workforce that enhances operational efficiency and supports sustainable industrial growth. </span>
            </p>
            <p className="text-slate-500 text-sm italic text-justify border-l-4 border-blue-600 pl-4 bg-slate-50 py-3 rounded-r-xl">
              "We provide technicians with the diagnostic capability to accurately read system pressures, identify structural anomalies, and avoid catastrophic operational breakdown costs."
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-gray-200 bg-black">
              <video
                className="w-full h-[300px] md:h-[450px] object-cover"
                controls
              // Optional: Add a poster image
              >
                <source src="https://res.cloudinary.com/dl6q4eiqn/video/upload/v1781522893/IMG_0260_1__compressed_ugawyv.mp4" type="video/mp4" />

                Your browser does not support the video tag.
              </video>
            </div>
          </div>

        </div>
      </section>

      {/* 4. PREMIUM COMPREHENSIVE CURRICULUM PROFILE - WITH BADGE */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Subtle grid accent design overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">

          <div className="lg:col-span-5 space-y-6">
            {/* BADGE ADDED HERE */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-400/30 backdrop-blur-sm">
              <Award className="w-4 h-4 text-blue-400" />
              <span className="text-xs font-bold uppercase tracking-wider text-blue-300">
                • Learn • Practice • Troubleshoot • succeed
              </span>
            </div>

            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Industrial Hydraulic Technician Certification
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed text-justify font-light">
              An intense immersive path designed to transform entry-level mechanical backgrounds into fully independent fluid system diagnosticians ready for immediate plant deployment.
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              <span className="bg-white/5 text-slate-200 text-xs font-medium px-3.5 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">Full 1-Year Curriculum</span>
              <span className="bg-white/5 text-slate-200 text-xs font-medium px-3.5 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">Deep Lab Diagnostic Exposure</span>
              <span className="bg-white/5 text-slate-200 text-xs font-medium px-3.5 py-1.5 rounded-lg border border-white/10 backdrop-blur-sm">International Standard Audited</span>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white text-slate-900 p-6 sm:p-10 rounded-3xl shadow-2xl relative overflow-hidden border border-slate-100">
            <div className="absolute -top-6 -right-6 p-4 opacity-[0.02] text-slate-950">
              <BookOpen className="w-64 h-64" />
            </div>

            <h4 className="text-lg font-extrabold text-blue-950 mb-8 flex items-center gap-2.5">
              <ShieldCheck className="w-5 h-5 text-blue-600" /> Key Structural Highlights
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {programBullets.map((bullet, idx) => (
                <div key={idx} className="flex items-start gap-3 group">
                  <div className="mt-1 flex-shrink-0 w-5 h-5 rounded-md bg-blue-50 text-blue-600 flex items-center justify-center border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-slate-700 text-xs sm:text-sm leading-relaxed font-medium">{bullet}</p>
                </div>
              ))}
            </div>

            <div className="mt-10 pt-6 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4 text-xs font-bold tracking-wide text-slate-400">
              <span>ESTABLISHED IN JAMSHEDPUR INDUSTRIAL REALM</span>
              <a href="course-offered.pdf" className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 group">
                Request Syllabus PDF <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. CORPORATE UPSKILLING MATRIX SECTION WITH DOWNLOAD PDF */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-20">
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold tracking-widest text-blue-600 bg-blue-50 uppercase">
            <Briefcase className="w-3.5 h-3.5" /> B2B Engineering Operations Upskilling
          </div>
          <h3 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Corporate Trainings
          </h3>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto font-light text-justify">
            Empower your core engineering crews with ultra-focused structural programs designed to eliminate operational plant downtimes.
          </p>
        </div>

        {/* Dynamic Multi-Card Layout Matrix */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {corporateCourses.map((course, idx) => (
            <div
              key={idx}
              className="bg-[#143f6f] border border-slate-200/70 rounded-2xl p-6 hover:border-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600 flex items-center justify-center border border-slate-100 transition-colors duration-300">
                  {course.icon}
                </div>

                {/* Heading */}
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    {course.audience}
                  </span>

                  <h4 className="text-base text-center font-bold text-white mt-1">
                    {course.title}
                  </h4>
                </div>

                {/* Description */}
                <div className="text-xs text-white">
                  {course.decr ? (
                    <ol className="list-decimal pl-5 space-y-2">
                      {course.decr.map((item) => (
                        <li
                          key={item.id}
                          className="flex justify-between gap-4"
                        >
                          <span>{item.title}</span>
                          <span className="font-semibold whitespace-nowrap">
                            {item.duration}
                          </span>
                        </li>
                      ))}
                    </ol>
                  ) : (
                    <p className="leading-relaxed text-justify">
                      {course.description}
                    </p>
                  )}
                </div>
              </div>

              {/* Footer */}
              <div className="mt-8 pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium">
                Program Duration
                </span>

                <span className="bg-blue-50/80 text-blue-700 font-extrabold px-3 py-1 rounded-md border border-blue-100">
                  {course.duration}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* DOWNLOAD PDF SECTION - Added after corporate cards */}
        <div className="mt-12 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 sm:p-8 border border-blue-200/50 shadow-lg">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-blue-600/10 flex items-center justify-center flex-shrink-0">
                <FileText className="w-7 h-7 text-blue-600" />
              </div>
              <div>
                <h4 className="text-lg font-bold text-slate-900">Download Course Brochure</h4>
                <p className="text-sm text-slate-600">Get complete details about our training programs, curriculum, and fee structure</p>
              </div>
            </div>
            <a 
              href="/Resilient-Institute-CORPORATE-TRAINING-INFORMATION.pdf" 
              download
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg shadow-blue-600/20 hover:shadow-blue-600/40 hover:-translate-y-0.5 flex-shrink-0"
            >
              <Download className="w-5 h-5" />
              Download PDF
            </a>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400 text-center mb-12">
             Why Choose us?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
            {features.map((feature, idx) => (
              <div
                key={idx}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl p-5 transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400/50"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="relative">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/20 flex items-center justify-center mb-4">
                    <div className="w-3 h-3 rounded-full bg-cyan-400" />
                  </div>

                  <h3 className="text-sm font-bold text-white leading-tight">
                    {feature.label}
                  </h3>

                  <p className="text-xs text-slate-400 mt-2 group-hover:text-slate-300 transition-colors">
                    {feature.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. REWORKED FAQ INTERACTIVE ACCORDION HUB */}
      <section className="py-2 pb-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-7 space-y-3">
          <div className="w-12 h-6 rounded-full bg-blue-50 flex items-center justify-center text-blue-600 mx-auto border border-blue-100 shadow-inner">
            <HelpCircle className="w-6 h-2" />
          </div>
          <h3 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">Technical <span className='text-blue-700'>Clarifications</span> Hub</h3>
          <p className="text-slate-900 text-sm max-w-md mx-auto font-light">Everything you need to verify regarding enrollment logistics and course expectations.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div key={idx} className={`bg-white border rounded-2xl overflow-hidden transition-all duration-300 ${openFaq === idx ? 'border-blue-500 shadow-md' : 'border-slate-200 hover:border-slate-300'}`}>
              <button
                onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                className="w-full p-4 text-left flex justify-between items-center text-sm sm:text-base font-bold text-slate-900 group"
              >
                <span className={openFaq === idx ? 'text-blue-950 font-extrabold text-[16px]' : 'group-hover:text-blue-600 transition-colors'}>{faq.q}</span>
                <div className={`w-6 h-2 rounded-full flex items-center justify-center transition-colors ${openFaq === idx ? 'bg-blue-50 text-blue-600' : 'bg-slate-50 text-slate-400'}`}>
                  {openFaq === idx ? (
                    <Minus className="w-3.5 h-3.5 flex-shrink-0" />
                  ) : (
                    <Plus className="w-3.5 h-3.5 flex-shrink-0" />
                  )}
                </div>
              </button>

              <div className={`transition-all duration-500 ease-in-out overflow-hidden ${openFaq === idx ? 'max-h-[300px] opacity-100 border-t border-slate-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
                <p className="p-3 text-[14px] sm:text-sm md:text-base leading-relaxed font-sm bg-slate-50/50">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

   {/* 8. HIGH-END REGISTRATION HUB / INQUIRY SECTION - UPDATED WITH SMALLER FORM */}
<section id="enroll" className="bg-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
  {/* Abstract decorative graphic patterns */}
  <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
  <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

  <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20 relative z-10">

    <div className="lg:col-span-5 space-y-4 flex flex-col justify-center">
      <h3 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
        Initiate Professional <br />Systems Onboarding
      </h3>
      <p className="text-slate-300 text-sm leading-relaxed font-light text-justify">
        Connect directly with our validation team. Whether you are an individual technician tracking open career enrollment pathways or a group industrial lead targeting tailored crew upskilling modules.
      </p>

      <div className="space-y-3 pt-2 text-xs sm:text-sm">
        <a href="/Contact_us" className="flex items-center gap-3 group cursor-pointer">
          <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <Phone className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-slate-400 text-[9px] font-bold tracking-widest uppercase">Direct Helpdesk</p>
            <p className="font-semibold text-white text-sm group-hover:text-blue-400 transition-colors">Contact Admissions Office</p>
          </div>
        </a>

        <div className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
            <MapPin className="w-3.5 h-3.5" />
          </div>
          <div>
            <p className="text-slate-400 text-[9px] font-bold tracking-widest uppercase">Operations Core Base</p>
            <p className="font-semibold text-white text-sm">Jamshedpur, Jharkhand, India</p>
          </div>
        </div>
      </div>
    </div>

    {/* SMALLER CONTACT FORM */}
    <div className="lg:col-span-6 lg:col-start-7">
      <div className="bg-white border shadow-xl rounded-2xl overflow-hidden">
        <div className="bg-blue-900 text-white p-4">
          <div className="flex items-center gap-2.5">
            <MessageSquare className="w-5 h-5" />
            <div>
              <h3 className="font-bold text-base">
                Send Us A Message
              </h3>
              <p className="text-blue-200 text-xs">
                Fill out the form and we'll contact you soon.
              </p>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-5 space-y-3.5"
        >
          <div className="grid md:grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Full Name"
              required
              className="border rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-600 text-slate-900"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              required
              className="border rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-600 text-slate-900"
            />
          </div>

          <input
            type="email"
            placeholder="Email Address"
            required
            className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-600 text-slate-900"
          />

          <select className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-600 text-slate-900">
            <option>Select Enquiry Type</option>
            <option>Admission</option>
            <option>Corporate Training</option>
            <option>Placement Support</option>
            <option>General Enquiry</option>
          </select>

          <textarea
            rows="4"
            placeholder="Write your message..."
            required
            className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:border-blue-600 resize-none text-slate-900"
          />

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg text-sm">
              Message sent successfully!
            </div>
          ) : (
            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2.5 rounded-lg flex justify-center items-center gap-2 transition text-sm"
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

    </div>
  );
}