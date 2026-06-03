import React from 'react';
import { 
  Compass, 
  Briefcase, 
  FileText, 
  Users, 
  Laptop, 
  ArrowUpRight, 
  GraduationCap 
} from 'lucide-react';

export default function CareerSupport() {
  const pillars = [
    {
      icon: <Compass className="w-6 h-6 text-blue-600" />,
      title: "Career Exploration & Advising",
      description: "Identify your unique strengths early through personalized planning and expert guidance to confidently choose your academic and professional path.",
      impact: "Informed choices for majors & extracurriculars"
    },
    {
      icon: <Briefcase className="w-6 h-6 text-blue-600" />,
      title: "Internship & Experiential Learning",
      description: "Gain direct access to industry internships, part-time roles, and hands-on projects that align directly with your technical goals.",
      impact: "Builds a resume that stands out to recruiters"
    },
    {
      icon: <FileText className="w-6 h-6 text-blue-600" />,
      title: "Search & Readiness Support",
      description: "Master the job market with tailored resume crafting, simulated mock interviews, career workshops, and dedicated 1-on-1 coaching.",
      impact: "Enter the workforce with absolute confidence"
    },
    {
      icon: <Users className="w-6 h-6 text-blue-600" />,
      title: "Employer Connections & Networking",
      description: "Tap into an expansive ecosystem of career fairs, corporate campus visits, and a dedicated alumni mentoring network.",
      impact: "Build vital industry relationships before graduation"
    },
    {
      icon: <Laptop className="w-6 h-6 text-blue-600" />,
      title: "24/7 Digital Access via RIH Connect",
      description: "Our modern online platform allows you to search job boards, schedule coaching, and access resources seamlessly anytime, anywhere.",
      impact: "Flexible, continuous career preparation"
    }
  ];

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen antialiased selection:bg-blue-500 selection:text-white">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white py-20 lg:py-28 px-4 sm:px-6 lg:px-8">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgdmlld0JveD0iMCAwIDQwIDQwIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBmaWxsPSJub25lIi8+CjxjaXJjbGUgY3g9IjIiIGN5PSIyIiByPSIxIiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMDUiLz4KPC9zdmc+')] bg-repeat" />
        <div className="relative max-w-6xl mx-auto text-center">
          <span className="inline-flex items-center gap-1.5 py-1.5 px-3 rounded-full text-xs font-semibold bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-6">
            <GraduationCap className="w-3.5 h-3.5" /> Beyond the Classroom
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-3xl mx-auto leading-tight">
            Career Planning & Placement Support
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto font-light leading-relaxed">
            At the <span className="text-white font-semibold">Resilient Institute of Hydraulics (RIH)</span>, career placement services are seamlessly woven into your student journey from day one.
          </p>
        </div>
      </section>

      {/* Core Philosophy Blockquote */}
      <section className="max-w-4xl mx-auto -mt-10 px-4 sm:px-6 relative z-10">
        <div className="bg-white rounded-2xl shadow-xl p-8 sm:p-10 border border-slate-100 ring-1 ring-slate-900/5">
          <blockquote className="text-lg sm:text-xl font-medium text-slate-800 text-center italic leading-relaxed">
            “Choosing an institution isn’t just about what happens in the classroom—it’s also about how well that institution prepares students for life after graduation. RIH Connect ensures you are not just preparing to graduate, but preparing for a meaningful career.”
          </blockquote>
        </div>
      </section>

      {/* Grid Features */}
      <section className="max-w-6xl mx-auto py-16 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">The RIH Connect Advantage</h2>
          <p className="mt-3 text-slate-600 max-w-xl mx-auto">
            Our comprehensive digital ecosystem brings modern tools, actionable insights, and industry networks straight to you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {pillars.map((pillar, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="w-12 h-12 rounded-lg bg-blue-50 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">{pillar.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">{pillar.description}</p>
              </div>
              <div className="pt-4 border-t border-slate-50 mt-auto">
                <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md inline-block">
                  Impact: {pillar.impact}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Desktop Responsive Data Table */}
      <section className="max-w-6xl mx-auto pb-20 px-4 sm:px-6 lg:px-8 hidden md:block">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="p-6 bg-slate-900 text-white">
            <h3 className="text-lg font-bold">Quick Evaluation Checklist</h3>
            <p className="text-xs text-slate-400 mt-1">What to look for when evaluating your future career placement options.</p>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-xs font-bold text-slate-500 uppercase tracking-wider">
                <th className="px-6 py-4">Core Service</th>
                <th className="px-6 py-4">What RIH Delivers</th>
                <th className="px-6 py-4 text-right">Actionable Goal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm text-slate-600">
              {pillars.slice(0, 4).map((pillar, idx) => (
                <tr key={idx} className="hover:bg-slate-50/70 transition-colors">
                  <td className="px-6 py-4 font-semibold text-slate-900">{pillar.title.split(' & ')[0]}</td>
                  <td className="px-6 py-4 max-w-sm">{pillar.description}</td>
                  <td className="px-6 py-4 text-right text-blue-600 font-medium">{pillar.impact}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-5xl mx-auto mb-20 px-4 sm:px-6">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden text-center sm:text-left sm:flex sm:items-center sm:justify-between gap-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white/10 via-transparent to-transparent opacity-60" />
          <div className="relative z-10 max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Ready to launch your career confidently?</h3>
            <p className="mt-3 text-blue-100 text-sm sm:text-base leading-relaxed">
              Gain the toolkit, interactive experiential learning loops, and deep-set corporate connections necessary to step directly from graduation into your industry.
            </p>
          </div>
          <div className="mt-6 sm:mt-0 relative z-10 flex-shrink-0">
            <button className="w-full sm:w-auto bg-white text-blue-700 font-semibold px-6 py-3.5 rounded-xl shadow-md hover:bg-slate-50 transition-colors inline-flex items-center justify-center gap-2 group text-sm">
              Explore RIH Connect 
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </section>
      
    </div>
  );
}