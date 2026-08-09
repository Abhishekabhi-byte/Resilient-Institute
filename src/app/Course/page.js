"use client";
import React from 'react';
import { 
  Award, 
  Users, 
  Wrench, 
  Briefcase, 
  Calendar, 
  Clock, 
  GraduationCap,
  CheckCircle,
  ArrowRight,
  Star,
  Zap,
  Shield,
  Target,
  Sparkles,
  BookOpen,
  ChevronRight,
  PlayCircle,
  FileText,
  Building2,
  Factory,
  Truck,
  Ship,
  Plane,
  ShieldCheck,
  HardHat,
  Train,
  Droplet,
  Gauge,
  Settings,
  Toolbox
} from 'lucide-react';

export default function HydraulicTechnicianCourse() {
  // Course details from the image
  const courseDetails = {
    title: "One-Year Certificate Course in Hydraulic Technician",
    eligibility: "10+2 / ITI / Diploma Pass",
    duration: "1 Year",
    scholarships: "Scholarships Available for meritorious and deserving candidates",
    tagline: "Join Today for Better Tomorrow",
    approval: "Resilient Institute of Hydraulics is approved by Indian Iron & Steel Sector Skill Council (IISSSC) and recognized by Parker Hannifin, USA."
  };

  // Why Choose Us features
  const features = [
    { icon: <Wrench className="w-5 h-5" />, title: "Practical Skill Development", color: "blue" },
    { icon: <Briefcase className="w-5 h-5" />, title: "Industry-Relevant Training", color: "green" },
    { icon: <Users className="w-5 h-5" />, title: "Expert Trainers", color: "purple" },
    { icon: <Zap className="w-5 h-5" />, title: "Learn & Earn Scheme", color: "amber" },
    { icon: <Shield className="w-5 h-5" />, title: "Modern Workshop Facilities", color: "red" },
    { icon: <Target className="w-5 h-5" />, title: "Career-Oriented Learning", color: "teal" }
  ];

  // Course Highlights
  const courseHighlights = [
    { icon: <Clock className="w-5 h-5" />, title: "Duration", value: "1 Year" },
    { icon: <BookOpen className="w-5 h-5" />, title: "Training", value: "Theory Plus Practical" },
    { icon: <Building2 className="w-5 h-5" />, title: "Lab Facility", value: "Modern Hydraulic Laboratory" },
    { icon: <Toolbox className="w-5 h-5" />, title: "Equipment", value: "Hands-on Industrial Equipment" },
    { icon: <Users className="w-5 h-5" />, title: "Faculty", value: "Experienced Faculty" },
    { icon: <Target className="w-5 h-5" />, title: "Curriculum", value: "Industry-Oriented" },
    { icon: <ShieldCheck className="w-5 h-5" />, title: "Safety", value: "Safety & Maintenance Practices" },
    { icon: <Award className="w-5 h-5" />, title: "Certification", value: "On Successful Completion" },
    { icon: <Briefcase className="w-5 h-5" />, title: "Placement", value: "Placement Assistance" },
  ];

  // Work Opportunities
  const workOpportunities = [
    { icon: <Factory className="w-5 h-5" />, title: "Steel Industries" },
    { icon: <Truck className="w-5 h-5" />, title: "Automobile Industries" },
    { icon: <Building2 className="w-5 h-5" />, title: "Process Industries" },
    { icon: <Plane className="w-5 h-5" />, title: "Aircraft Maintenance" },
    { icon: <Droplet className="w-5 h-5" />, title: "Oil & Gas Exploration" },
    { icon: <Ship className="w-5 h-5" />, title: "Marine Engineering" },
    { icon: <ShieldCheck className="w-5 h-5" />, title: "Defense Organizations" },
    { icon: <Train className="w-5 h-5" />, title: "Railway" },
    { icon: <HardHat className="w-5 h-5" />, title: "Mining" },
    { icon: <Gauge className="w-5 h-5" />, title: "Heavy Engineering" },
  ];

  // Career Opportunities
  const careerOpportunities = [
    "Hydraulic Technician",
    "Maintenance Technician",
    "Service Engineer Assistant",
    "Hydraulic Assembly Technician",
    "Industrial Maintenance Technician",
    "Construction Equipment Technician",
    "Manufacturing Plant Technician"
  ];

  // Success metrics
  const metrics = [
    { value: "100%", label: "Practical Training" },
    { value: "100%", label: "Placement Assistance" },
    { value: "50+", label: "Industry Partners" },
    { value: "4.8/5", label: "Student Rating" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50/30 font-sans antialiased">
      
      {/* Hero Section with Course Details */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white pt-16 pb-0 md:pt-5 md:pb-0">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgdmlld0JveD0iMCAwIDYwIDYwIj4KPHJlY3Qgd2lkdGg9IjYwIiBoZWlnaHQ9IjYwIiBmaWxsPSJub25lIi8+CjxjaXJjbGUgY3g9IjMwIiBjeT0iMzAiIHI9IjIiIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSIvPgo8L3N2Zz4=')] bg-repeat" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="py-12 lg:pb-10 lg:pt-33">
              <h1 className="text-4xl sm:text-5xl lg:text-5xl font-extrabold leading-tight tracking-tight">
                {courseDetails.title}
              </h1>
              
              <div className="mt-4 flex flex-wrap items-center gap-3 text-blue-200">
                <div className="flex items-center gap-1.5 bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-400/20">
                  <GraduationCap className="w-4 h-4" />
                  <span>{courseDetails.eligibility}</span>
                </div>
                <div className="flex items-center gap-1.5 bg-blue-500/10 px-3 py-1.5 rounded-full border border-blue-400/20">
                  <Calendar className="w-4 h-4" />
                  <span>{courseDetails.duration}</span>
                </div>
              </div>

              <p className="mt-6 text-[17px] text-slate-300 max-w-xl leading-relaxed">
                Become a certified hydraulic technician with hands-on training, industry exposure, 
                and expert guidance. Master the skills that drive heavy machinery and industrial systems worldwide.
              </p>

              {/* CTA Buttons */}
              <div className="mt-8 flex flex-wrap gap-4">
                <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 inline-flex items-center gap-2 shadow-lg shadow-blue-600/30 hover:shadow-blue-600/50">
                <a href='/Signup'>Apply Now</a>  <ArrowRight className="w-4 h-4" />
                </button>
                <button className="bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white font-semibold px-8 py-3.5 rounded-xl transition-all duration-300 inline-flex items-center gap-2 border border-white/20">
                  <PlayCircle className="w-4 h-4" /> <a href= '/Resilient Institute Information Brochure.pdf'> Download Brochure</a>
                </button>
              </div>

              {/* Scholarship Banner */}
              <div className="mt-6 p-4 bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-sm rounded-xl border border-blue-400/20 inline-flex items-center gap-3">
                <Award className="w-5 h-5 text-yellow-400" />
                <span className="text-blue-100 font-medium">{courseDetails.scholarships}</span>
              </div>
            </div>

            {/* Right Content - Stats & Info */}
            <div className="hidden lg:grid grid-cols-2 gap-4 pb-8">
              {metrics.map((metric, index) => (
                <div key={index} className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 text-center hover:bg-white/15 transition-colors">
                  <div className="text-3xl font-bold text-white">{metric.value}</div>
                  <div className="text-sm text-slate-300 mt-1">{metric.label}</div>
                </div>
              ))}
              <div className="col-span-2 bg-blue-600/20 backdrop-blur-sm rounded-2xl p-6 border border-blue-400/20 text-center">
                <p className="text-white font-medium text-lg">"{courseDetails.tagline}"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Wave */}
      <div className="relative mt-[-70px] leading-[0]">
  <svg
    viewBox="0 0 1440 120"
    fill="none"
    xmlns=""
    className="w-full block"
  >
    <path
      d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 70C840 80 960 100 1080 105C1200 110 1320 110 1380 110L1440 110V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
      fill="#F8FAFC"
      stroke="none"
    />
  </svg>
</div>
      </section>

      {/* Why Choose Us Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-2 relative z-10">
        <div className="bg-white rounded-t-[80px] rounded-b-2xl shadow-xl p-8 sm:p-10 border border-slate-100">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-900">Why Choose Us?</h2>
            <p className="mt-2 text-slate-600">Here's why students trust us for their hydraulic technician training</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, index) => {
              const colorMap = {
                blue: "bg-blue-50 text-blue-600 border-blue-200",
                green: "bg-emerald-50 text-emerald-600 border-emerald-200",
                purple: "bg-purple-50 text-purple-600 border-purple-200",
                amber: "bg-amber-50 text-amber-600 border-amber-200",
                red: "bg-rose-50 text-rose-600 border-rose-200",
                teal: "bg-teal-50 text-teal-600 border-teal-200"
              };
              return (
                <div 
                  key={index}
                  className={`flex items-center gap-3 p-4 rounded-xl border ${colorMap[feature.color]} hover:shadow-md transition-all duration-300`}
                >
                  <div className="flex-shrink-0">{feature.icon}</div>
                  <span className="font-medium text-slate-800">{feature.title}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Approval Badge Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 sm:p-8 border border-blue-200/50 shadow-sm">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-full bg-blue-600/10 flex items-center justify-center flex-shrink-0 mt-1">
              <Award className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                <span className="font-bold text-slate-900">Resilient Institute of Hydraulics</span> is approved by 
                <span className="font-semibold text-blue-700"> Indian Iron & Steel Sector Skill Council (IISSSC)</span> and 
                recognized by <span className="font-semibold text-blue-700">Parker Hannifin, USA</span>.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Course Highlights Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900  tracking-tight">Course Highlights</h2>
          <p className="mt-2 text-slate-600">Everything you need to know about our comprehensive training program</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courseHighlights.map((highlight, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl p-5 border border-slate-100 shadow-sm hover:shadow-[0_10px_30px_rgba(37,99,235,0.15)] hover:-translate-y-1 transition-all duration-300 flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 flex-shrink-0">
                {highlight.icon}
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{highlight.title}</p>
                <p className="text-sm font-bold text-slate-800">{highlight.value}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Work Opportunities Section */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl text-blue-800 font-bold tracking-tight">Work Opportunities In</h2>
            <p className="mt-2 text-slate-300">Diverse industries where our graduates are making an impact</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {workOpportunities.map((opportunity, index) => (
              <div 
                key={index}
                className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-blue-400/50 transition-all duration-300 hover:bg-white/10 hover:-translate-y-1 group text-center"
              >
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 text-blue-400 flex items-center justify-center mx-auto mb-2 group-hover:bg-blue-500/30 group-hover:text-blue-300 transition-colors">
                  {opportunity.icon}
                </div>
                <p className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                  {opportunity.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Career Opportunities Section */}
      <section className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 border border-slate-100">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Career Opportunities As</h2>
            <p className="mt-2 text-slate-600">Graduate roles that await you after successful completion</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {careerOpportunities.map((career, index) => (
              <div 
                key={index}
                className="flex items-center gap-3 p-4 rounded-xl bg-gradient-to-r from-blue-50 to-indigo-50/50 border border-blue-100/50 hover:border-blue-300 transition-all duration-300 hover:shadow-md group"
              >
                <div className="w-6 h-6 rounded-full bg-blue-600/10 text-blue-600 flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                  <CheckCircle className="w-3.5 h-3.5" />
                </div>
                <span className="font-medium text-slate-700 group-hover:text-blue-700 transition-colors">
                  {career}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}