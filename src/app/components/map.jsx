// components/ContactSection.jsx
'use client';

import React, { useState } from 'react';

const Form_section = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise((resolve) => setTimeout(resolve, 1000));

      setSubmitStatus('success');

      setFormData({
        name: '',
        email: '',
        message: ''
      });

      setTimeout(() => setSubmitStatus(null), 5000);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-[#f4f6f9] to-[#e8edf5] px-[6%] py-[60px] dark:from-[#1a1a2e] dark:to-[#16213e]">

      {/* Background Decoration */}
      <div className="pointer-events-none absolute -right-1/2 -top-1/2 h-[200%] w-[200%] bg-[radial-gradient(circle,rgba(0,148,255,0.03)_0%,transparent_70%)]" />

      <div className="relative z-10 mx-auto flex max-w-[1400px] flex-col gap-10 lg:flex-row lg:gap-[50px]">

        {/* LEFT SIDE */}
        <div
          className="group relative min-h-[550px] flex-1 overflow-hidden rounded-[20px] bg-cover bg-center shadow-[0_20px_40px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-[5px]"
          style={{
            backgroundImage:
              "url('https://aurorashipping.net/wp-content/uploads/2025/12/yatch-agency.png')"
          }}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-[rgba(10,41,71,0.92)] to-[rgba(2,31,58,0.96)] transition-all duration-300 group-hover:from-[rgba(10,41,71,0.88)] group-hover:to-[rgba(2,31,58,0.94)]" />

          {/* Content */}
          <div className="relative z-10 p-[25px] sm:p-[30px] md:p-[40px] text-white">

            <h2 className="mb-[15px] animate-[fadeInUp_0.6s_ease-out] text-[24px] font-bold sm:text-[26px] md:text-[32px] lg:text-[38px]">
              Get In Touch!
            </h2>

            <p className="mb-[25px] animate-[fadeInUp_0.6s_ease-out_0.1s_backwards] text-[13px] leading-[1.6] opacity-90 sm:text-[14px] md:text-[15px]">
              For new projects, dry-dock support, or port calls, contact us for
              tailored services and reliable vessel solutions support every time.
            </p>

            {/* FORM */}
            <form
              onSubmit={handleSubmit}
              className="animate-[fadeInUp_0.6s_ease-out_0.2s_backwards]"
            >
              <input
                type="text"
                name="name"
                placeholder="Name..."
                value={formData.name}
                onChange={handleChange}
                required
                className="mb-[18px] w-full rounded-[10px] border border-white/30 bg-white/10 px-4 py-[14px] text-[14px] text-white outline-none transition-all duration-300 placeholder:text-white/70 focus:border-[#0094ff] focus:bg-white/15 focus:shadow-[0_0_10px_rgba(0,148,255,0.3)]"
              />

              <input
                type="email"
                name="email"
                placeholder="Email..."
                value={formData.email}
                onChange={handleChange}
                required
                className="mb-[18px] w-full rounded-[10px] border border-white/30 bg-white/10 px-4 py-[14px] text-[14px] text-white outline-none transition-all duration-300 placeholder:text-white/70 focus:border-[#0094ff] focus:bg-white/15 focus:shadow-[0_0_10px_rgba(0,148,255,0.3)]"
              />

              <textarea
                name="message"
                rows="4"
                placeholder="Message..."
                value={formData.message}
                onChange={handleChange}
                required
                className="mb-[18px] min-h-[100px] w-full resize-y rounded-[12px] border border-white/30 bg-white/10 px-4 py-[14px] text-[14px] text-white outline-none transition-all duration-300 placeholder:text-white/70 focus:border-[#0094ff] focus:bg-white/15 focus:shadow-[0_0_10px_rgba(0,148,255,0.3)]"
              />

              {/* BUTTON */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="relative w-full overflow-hidden rounded-[10px] bg-gradient-to-r from-[#0094ff] to-[#0077cc] px-8 py-[14px] text-[15px] font-semibold text-white transition-all duration-300 hover:-translate-y-[2px] hover:shadow-[0_5px_15px_rgba(0,148,255,0.4)] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="absolute left-[-100%] top-0 h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-all duration-500 hover:left-[100%]" />

                <span className="relative z-10">
                  {isSubmitting ? 'Sending...' : 'Contact Our Team'}
                </span>
              </button>

              {/* SUCCESS */}
              {submitStatus === 'success' && (
                <div className="mt-[15px] animate-[fadeInUp_0.3s_ease-out] rounded-[8px] border border-green-500/30 bg-green-500/20 p-[10px] text-center text-[13px] text-green-400">
                  ✓ Message sent successfully! We'll get back to you soon.
                </div>
              )}

              {/* ERROR */}
              {submitStatus === 'error' && (
                <div className="mt-[15px] animate-[fadeInUp_0.3s_ease-out] rounded-[8px] border border-red-500/30 bg-red-500/20 p-[10px] text-center text-[13px] text-red-300">
                  ✗ Failed to send message. Please try again later.
                </div>
              )}
            </form>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex-1 animate-[fadeInRight_0.8s_ease-out]">

          <h2 className="relative mb-[15px] inline-block text-[22px] font-bold text-[#0b2c4d] after:absolute after:bottom-[-8px] after:left-0 after:h-[3px] after:w-[50px] after:rounded-full after:bg-gradient-to-r after:from-[#0094ff] after:to-[#0077cc] dark:text-slate-200 sm:text-[24px] md:text-[30px] lg:text-[36px]">
            Our Location!
          </h2>

          <p className="mb-[25px] leading-[1.6] text-[#555] dark:text-slate-400">
            We respond quickly, work transparently, and focus on long-term
            partnerships across the maritime value chain.
          </p>

          {/* MAP */}
          <div className="overflow-hidden rounded-[16px] shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition-all duration-300 hover:-translate-y-[5px] hover:shadow-[0_15px_40px_rgba(0,0,0,0.15)]">

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d6206.738065991157!2d86.10333584125662!3d22.8106034906407!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e500504e900b%3A0xb22a921efdb36caf!2sRESILIENT%20TECHNICAL%20SOLUTIONS!5e0!3m2!1sen!2sin!4v1778571351691!5m2!1sen!2sin"
              title="Our Location Map"
              loading="lazy"
              allowFullScreen
              className="block h-[280px] w-full border-0 sm:h-[320px] md:h-[400px]"
            />
          </div>
        </div>
      </div>

      {/* Custom Keyframes */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInRight {
          from {
            opacity: 0;
            transform: translateX(30px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
      `}</style>
    </section>
  );
};

export default Form_section;