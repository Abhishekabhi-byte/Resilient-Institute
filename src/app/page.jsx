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
  Briefcase
} from 'lucide-react';

export default function page() {
  // Slider State
  const [currentSlide, setCurrentSlide] = useState(0);
  
  // Interactive Active Course Tab State
  const [activeTab, setActiveTab] = useState(0);

  // Accordion FAQ State (null means all closed)
  const [openFaq, setOpenFaq] = useState(0);

  const heroSlides = [
    {
      image: "https://resilientinstitute.in/wp-content/uploads/2026/04/resized_1.jpg",
    
      title: "Transforming Technical Knowledge",
      highlight: "Into Industrial Expertise",
      description: "Empowering Next-Gen engineers, field technicians, and industry specialists with high-fidelity machinery certification systems."
    },
    {
      image: "https://resilientinstitute.in/wp-content/uploads/2026/04/resized_4.jpg",
      
      title: "Empowering Ambitious Minds",
      highlight: "With Learn & Earn Ecosystems",
      description: "Bridge the absolute gap between standard technical academia and deployment-ready industrial field mechanics metrics."
    },
    {
      image: "https://resilientinstitute.in/wp-content/uploads/2026/04/resized_3.jpg",
    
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

  const stats = [
    { value: "100%", label: "Practical Training Focus" },
    { value: "15+", label: "Heavy Industrial Partners" },
    { value: "500+", label: "Engineers Certified" },
    { value: "1:1", label: "Live Lab Machine Access" }
  ];

  const valueProps = [
    { 
      icon: <Layers className="w-6 h-6" />, 
      title: "Rigorous Labs Focus", 
      desc: "Step away from simple theoretical presentations. Learn by stripping, reconstructing, and configuring real hydraulic pump frameworks." 
    },
    { 
      icon: <Cpu className="w-6 h-6" />, 
      title: "Automation Convergence", 
      desc: "Understand how electro-hydraulic components integrate directly into complex PLC frameworks and smart factory systems." 
    },
    { 
      icon: <Users className="w-6 h-6" />, 
      title: "Veteran Industry Mentorship", 
      desc: "Be trained entirely by veteran field service engineers who carry decades of active deployment experience in heavy metallurgy sectors." 
    }
  ];

  const programBullets = [
    "Comprehensive full-time professional industry certification.",
    "Targeted eligibility tracking: open for standard 10+2 & ITI backgrounds.",
    "Fully approved via comprehensive framework metrics alignment.",
    "Endorsed by globally recognized machinery manufacturing brands.",
    "Built strictly around high-yield heavy hydraulic structural workflows.",
    "Guarantees specialized priority access to major core corporate job pools."
  ];

  const corporateCourses = [
    { 
      title: "Basic Industrial Hydraulics", 
      duration: "03 Days Intensive", 
      audience: "Technicians & Supervisors",
      description: "Master fundamental fluid power properties, symbols, circuit blueprints, and baseline pump operation protocols.",
      icon: <Wrench className="w-5 h-5" /> 
    },
    { 
      title: "Advanced Industrial Hydraulics", 
      duration: "05 Days Intensive", 
      audience: "Design Engineers & Specialists",
      description: "Diving deep into proportional valves, cartridge configurations, variable displacement control systems, and high-tier design dynamics.",
      icon: <Cpu className="w-5 h-5" /> 
    },
    { 
      title: "Hydraulics Fluids & Maintenance", 
      duration: "02 Days Fast-Track", 
      audience: "Plant Maintenance Personnel",
      description: "Prevent contamination failures through analytical oil monitoring, filtration architecture optimization, and seal mechanics.",
      icon: <Layers className="w-5 h-5" /> 
    },
    { 
      title: "System Troubleshooting & Triaging", 
      duration: "03 Days Intensive", 
      audience: "Breakdown Engineers",
      description: "Diagnose cavitation, extreme pressure drops, heat generation anomalies, and component component failure cycles.",
      icon: <Clock className="w-5 h-5" /> 
    },
  ];

  const features = [
    { label: "Streamlined Loan Support", sub: "Easy Academic Finance" },
    { label: "Elite Modern Housing", sub: "Accommodation Available" },
    { label: "Earn While You Learn", sub: "Real Industry Stipends" },
    { label: "Heavy Industrial Tours", sub: "Live Infrastructure Visits" },
    { label: "Targeted Placement Pools", sub: "Direct Corporate Hiring" },
    { label: "Lifetime Advisory Access", sub: "Unwavering Career Commitment" },
  ];

  const faqs = [
    { q: "What sectors utilize these hydraulic engineering skillsets?", a: "Heavy fluid power systems form the structural foundation of multiple mega industries, including mining excavation infrastructure, steel manufacturing plants, maritime setups, specialized automation factories, and aerospace engineering lines." },
    { q: "Are the training certifications valid at an international level?", a: "Yes. Our structural blueprints are matched with global corporate quality metrics, making graduates highly competitive across industrial deployment setups globally." },
    { q: "How much of the absolute curriculum is allocated to physical lab machines?", a: "We maintain an ironclad 100% practical integration approach. Students spend the vast majority of their program hours directly handling industrial machinery rigs, fluid benches, and live triaging setups." },
    { q: "Does the institute provide corporate custom on-site operations setup?", a: "Absolutely. Our specialized corporate B2B upskilling programs can be tailored, scaled, and deployed directly on-site at your plant floor or hosted within our advanced training facilities." }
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
            {/* Dynamic Background Image Layer */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-[7000ms] ease-out"
              style={{ 
                backgroundImage: `linear-gradient(to right, rgba(8, 15, 30, 0.95) 15%, rgba(8, 15, 30, 0.7) 10%, rgba(8, 15, 30, 0.3)), url('${slide.image}')` 
              }}
            />
            
            {/* Slide Content Alignment */}
            <div className="relative max-w-7xl mx-auto h-full flex items-center px-4 sm:px-6 lg:px-8">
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
                  <a href="#enroll" className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm shadow-xl shadow-blue-900/30 transition-all hover:-translate-y-0.5">
                    Enroll Instantly <ArrowRight className="w-4 h-4" />
                  </a>
                  <a href="#about" className="inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white/5 hover:bg-white/10 text-white font-semibold border border-white/10 text-sm transition-all backdrop-blur-sm">
                    Explore Our Track Record
                  </a>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Premium Slider Navigation Array Controls */}
        <div className="absolute bottom-10 left-0 right-0 z-20 px-4 sm:px-6 lg:px-8">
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

      {/* 2. LIVE STATISTICS FLASH LINE */}
      <section className="relative z-20 -mt-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 p-4 lg:p-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="p-4 text-center lg:first:pl-0 lg:last:pr-0">
              <p className="text-3xl sm:text-4xl font-black text-blue-900 tracking-tight">{stat.value}</p>
              <p className="text-xs sm:text-sm text-slate-500 font-medium mt-1">{stat.label}</p>
            </div>
          ))}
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
            <p className="text-slate-600 text-base leading-relaxed">
Resilient Institute of Hydraulics is a training and technical development center, dedicated to imparting knowledge and practical expertise in Hydraulic systems and technologies. The institute focuses on delivering industry-oriented education, hands-on training, and skill development programs tailored to the needs of modern industrial sectors such as mining, steel, manufacturing and heavy engineering.
            </p>
            <p className="text-slate-600 text-base leading-relaxed">
             With a commitment to excellence and innovation, we combine strong theoretical foundations with practical, real-world applications to prepare students, technicians, and engineers for successful careers in Hydraulic systems. <span className="text-slate-900 font-semibold ">Our mission is to develop a technically skilled workforce that enhances operational efficiency and supports sustainable industrial growth. </span>
            </p>
            <p className="text-slate-500 text-sm italic border-l-4 border-blue-600 pl-4 bg-slate-50 py-3 rounded-r-xl">
              "We provide technicians with the diagnostic capability to accurately read system pressures, identify structural anomalies, and avoid catastrophic operational breakdown costs."
            </p>
          </div>

          <div className="lg:col-span-5 space-y-4">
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
          </div>

        </div>
      </section>

      {/* 4. PREMIUM COMPREHENSIVE CURRICULUM PROFILE */}
      <section className="py-24 bg-gradient-to-b from-slate-900 to-slate-950 text-white px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Subtle grid accent design overlays */}
        <div className="absolute inset-0 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
        
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center relative z-10">
          
          <div className="lg:col-span-5 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-bold tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 uppercase">
              <GraduationCap className="w-4 h-4" /> Full Professional Program Track
            </div>
            <h3 className="text-3xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              Industrial Hydraulic Technician Certification
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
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
              <a href="#enroll" className="text-blue-600 hover:text-blue-700 inline-flex items-center gap-1 group">
                Request Syllabus PDF <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 5. CORPORATE UPSKILLING MATRIX SECTION */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-20">
          <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold tracking-widest text-blue-600 bg-blue-50 uppercase">
            <Briefcase className="w-3.5 h-3.5" /> B2B Engineering Operations Upskilling
          </div>
          <h3 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Advanced Corporate Trainings
          </h3>
          <p className="text-slate-500 text-sm sm:text-base max-w-2xl mx-auto font-light">
            Empower your core engineering crews with ultra-focused structural programs designed to eliminate operational plant downtimes.
          </p>
        </div>

        {/* Dynamic Multi-Card Layout Matrix */}
        <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-4 gap-8">
          {corporateCourses.map((course, idx) => (
            <div key={idx} className="bg-[#143f6f] border border-slate-200/70 rounded-2xl p-6 hover:border-blue-600 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between group">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-xl bg-slate-50 text-slate-700 group-hover:bg-blue-50 group-hover:text-blue-600 flex items-center justify-center border border-slate-100 transition-colors duration-300">
                  {course.icon}
                </div>
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{course.audience}</span>
                  <h4 className="text-base font-bold text-white mt-0.5 leading-snug  transition-colors">
                    {course.title}
                  </h4>
                </div>
                <p className="text-xs text-white leading-relaxed ">
                  {course.description}
                </p>
              </div>
              
              <div className="mt-8 pt-4 border-t border-slate-50 flex justify-between items-center text-xs">
                <span className="text-slate-400 font-medium">Timeline Blocks</span>
                <span className="bg-blue-50/80 text-blue-700 font-extrabold px-3 py-1 rounded-md border border-blue-100">
                  {course.duration}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

   <section className="py-20 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 px-4 sm:px-6 lg:px-8">
  <div className="max-w-7xl mx-auto">
    <p className="text-sm font-bold uppercase tracking-[0.3em] text-cyan-400 text-center mb-12">
      OUR KEY FEATURES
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

      {/* 8. HIGH-END REGISTRATION HUB / INQUIRY SECTION */}
      <section id="enroll" className="bg-slate-900 text-white py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        {/* Abstract decorative graphic patterns */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 relative z-10">
          
          <div className="lg:col-span-6 space-y-6 flex flex-col justify-center">
            <h3 className="text-3xl sm:text-5xl font-black tracking-tight leading-tight">
              Initiate Professional <br />Systems Onboarding
            </h3>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-light">
              Connect directly with our validation team. Whether you are an individual technician tracking open career enrollment pathways or a group industrial lead targeting tailored crew upskilling modules.
            </p>
            
            <div className="space-y-4 pt-4 text-xs sm:text-sm">
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Direct Helpdesk</p>
                  <p className="font-semibold text-white mt-0.5">Contact Admissions Office</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4 group">
                <div className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Operations Core Base</p>
                  <p className="font-semibold text-white mt-0.5">Jamshedpur, Jharkhand, India</p>
                </div>
              </div>
            </div>

           
          </div>

          {/* Registration Form Box */}
          <div className="lg:col-span-6 bg-white text-slate-900 p-6 sm:p-10 rounded-3xl shadow-2xl space-y-5 border border-slate-100">
            <div>
              <h4 className="text-lg font-black text-slate-900 tracking-tight">Onboarding Intake Portal</h4>
              <p className="text-xs text-slate-400 mt-1">Complete your basic  background summary fields below.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500"> Name</label>
                <input type="text" placeholder="Name" className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium" />
              </div>
              <div className="space-y-1.5">
                <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500"> Email</label>
                <input type="email" placeholder="123@company.com" className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium" />
              </div>
            </div>
            
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Contact No.</label>
              <input type="text" placeholder="+91 XXXXX XXXXX" className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium" />
            </div>

            <div className="space-y-1.5">
              <label className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Academic Background or Industrial Requirements</label>
              <textarea placeholder="Specify if 10+2/ITI student looking for course tracks or corporate team training..." rows={3} className="w-full text-xs p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 focus:outline-none focus:border-blue-600 focus:bg-white transition-all font-medium resize-none"></textarea>
            </div>
            
            <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-black rounded-xl text-xs tracking-widest uppercase transition-all shadow-lg shadow-blue-600/20 active:scale-[0.99]">
              Transmit Enrollment Details
            </button>
          </div>

        </div>
      </section>

    </div>
  );
}

