import React from 'react';

import { Award, ShieldCheck, Building2, Target, GraduationCap } from 'lucide-react'; 

export default function Accreditations_affiliation() {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 antialiased">
      
      {/* Hero Section / Header */}
      <section className="relative bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-20 lg:pt-30 px-4 sm:px-6 lg:px-8 text-center shadow-md">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px]"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <span className="inline-flex mt-8 items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-blue-500/20 text-blue-300 border border-blue-500/30 mb-4 uppercase tracking-wider">
            Official Partnerships
          </span>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-4">
            Accreditations & Certifications
          </h1>
          <p className="text-lg sm:text-lg text-blue-100/90 max-w-2xl mx-auto font-light leading-relaxed ">
            Ensuring all training programs meet nationally approved skill standards and global industry benchmarks.
          </p>
        </div>
      </section>

      {/* Main Core Affiliation Feature */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 mb-16 relative z-20">
        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-blue-100 text-blue-700 rounded-xl">
                <Award className="w-6 h-6" />
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-slate-900">
                Affiliated & Accredited Institution
              </h2>
            </div>
            <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
              <strong className="text-slate-900 font-semibold text-justify">Resilient Institute of Hydraulics</strong> is an affiliated and accredited training Institute of the <span className="text-blue-700 font-medium">Indian Iron & Steel Sector Skill Council (IISSSC)</span>. This ensures our training programs strictly align with industry requirements.
            </p>
            <p className="text-slate-600 leading-relaxed text-justify">
              This accreditation confirms that the institute follows approved curriculum frameworks, quality training processes, standardized assessments, and outcome-based learning—making its certifications widely accepted across industries in India.
            </p>
          </div>
          
          <div className="lg:col-span-5 bg-gradient-to-br from-slate-900 to-slate-800 text-white p-8 rounded-xl flex flex-col justify-between shadow-inner relative overflow-hidden h-full min-h-[250px]">
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl pointer-events-none"></div>
            <div>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-mono mb-2">Council Profile</p>
              <h3 className="text-xl font-bold text-white mb-3">About IISSSC</h3>
              <p className="text-sm text-slate-300 leading-relaxed font-light text-justify">
                The Indian Iron & Steel Sector Skill Council is a National Skill Development Corporation (NSDC)–approved Sector Skill Council, established to develop a skilled workforce for the Iron, Steel, and allied manufacturing sectors.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-slate-700/60 flex items-center gap-2 text-xs text-blue-400 font-medium tracking-wide">
              <ShieldCheck className="w-4 h-4" /> NSDC Approved Council
            </div>
          </div>
        </div>
      </section>

      {/* Credentials & Alignment Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Card 1: National Recognition */}
          <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6 sm:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-indigo-50 text-indigo-700 rounded-lg">
                <Building2 className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Key Credentials & National Recognition</h3>
            </div>
            <ul className="space-y-3.5">
              {[
                "Recognized and supported by NSDC (National Skill Development Corporation)",
                "Operates under the Ministry of Skill Development & Entrepreneurship (MSDE), Government of India",
                "Aligns training programs with National Skills Qualification Framework (NSQF)",
                "Actively contributes to the Skill India Mission, a flagship national initiative"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="flex-shrink-0 w-5 h-5 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center font-bold text-xs mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Card 2: Industry & MSME Alignment */}
          <div className="bg-white rounded-xl shadow-md border border-slate-100 p-6 sm:p-8 hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-emerald-50 text-emerald-700 rounded-lg">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-slate-900">Industry & MSME Alignment</h3>
            </div>
            <ul className="space-y-3.5">
              {[
                "Works closely with large industries, MSMEs, and manufacturing clusters",
                "Develops National Occupational Standards (NOS) and Qualification Packs (QPs)",
                "Ensures skills training matches real industrial job roles and productivity needs"
              ].map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-slate-600">
                  <span className="flex-shrink-0 w-5 h-5 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center font-bold text-xs mt-0.5">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </section>

      {/* Commitment & Value Grid */}
      <section className="bg-slate-100 py-16 border-t border-b border-slate-200/60">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            {/* Commitment */}
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">Commitment to Skill India Vision</h3>
              <p className="text-sm text-slate-500 mb-6 text-justify">Through its association with the IISSSC, Resilient Institute of Hydraulics actively supports the Government of India’s initiatives:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { title: "Employable Technicians", desc: "Creating industry-ready, highly technical skilled professionals." },
                  { title: "Skill-Based Growth", desc: "Promoting structural employment and grassroot entrepreneurship." },
                  { title: "Make in India", desc: "Supporting industrial and MSME manufacturing workforce needs." },
                  { title: "Youth Empowerment", desc: "Enhancing regional youth employability and productivity." }
                ].map((item, idx) => (
                  <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200/60 shadow-sm">
                    <h4 className="text-sm font-semibold text-slate-950 mb-1">{item.title}</h4>
                    <p className="text-xs text-slate-500 line-clamp-2">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Value for Students */}
            <div className="flex flex-col justify-between">
              <div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Value for Students</h3>
                <p className="text-sm text-slate-500  text-justify mb-6">What you gain as a certified individual from our institute:</p>
                <div className="space-y-3">
                  {[
                    "Nationally recognized certification valid across India.",
                    "High acceptance across industries, MSMEs, and heavy manufacturing units.",
                    "Uncompromised assurance of quality training and standardized assessment.",
                    "Strong lifelong foundation for employment, up-skilling, and career growth."
                  ].map((value, idx) => (
                    <div key={idx} className="flex items-center gap-3 bg-white p-3.5 rounded-xl border border-slate-200/40 shadow-xs">
                      <GraduationCap className="w-5 h-5 text-blue-600 flex-shrink-0" />
                      <p className="text-sm font-medium text-slate-700">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Global Partnership Footer Note */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-gradient-to-tr from-amber-50 to-orange-50 border border-amber-200/70 rounded-2xl p-6 sm:p-8 shadow-sm">
          <span className="text-[10px] font-bold tracking-widest uppercase bg-amber-200/60 text-amber-800 px-2.5 py-0.5 rounded-full mb-3 inline-block">
            Global Benchmarking
          </span>
          <p className="text-base sm:text-lg text-amber-950 font-medium leading-relaxed">
            "Course curriculum recognized by <span className="font-bold text-amber-900 underline decoration-amber-400 decoration-2 underline-offset-4">Parker Hannifin Corporation, Ohio, USA</span>, the global leader in motion technology."
          </p>
        </div>
        
      </section>

      {/* Recognition & Affiliation Logos */}
<section className="mt-8 mb-16">
  <div className="text-center mb-10">
    <h2 className="text-3xl font-bold text-slate-800">
      Recognitions & Affiliations
    </h2>
    <p className="text-gray-600 mt-2">
      Government Recognized • Industry Aligned • Globally Connected
    </p>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
    
    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center hover:shadow-xl transition">
      <img
        src="/ministry.jpeg"
        alt="MSDE"
        className="h-24 object-contain"
      />
    </div>

    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center hover:shadow-xl transition">
      <img
        src="/skill-india.jpeg"
        alt="Skill India"
        className="h-24 object-contain"
      />
    </div>

    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center hover:shadow-xl transition">
      <img
        src="/steel.jpeg"
        alt="IISSSC"
        className="h-24 object-contain"
      />
    </div>

    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center hover:shadow-xl transition">
      <img
        src="/nsdc.jpeg"
        alt="NSDC"
        className="h-24 object-contain"
      />
    </div>

    <div className="bg-white rounded-2xl shadow-md p-4 flex items-center justify-center hover:shadow-xl transition">
      <img
        src="/Parker-distributor_logo.png"
        alt="Parker Hannifin"
        className="h-24 w-25  object-contain"
      />
    </div>

  </div>
</section>

    </div>
  );
}