"use client";

import { useState, useRef, useEffect } from "react";
import { Eye, EyeOff, Mail, Lock, User, Phone, Building, ChevronDown, Check, ArrowRight, Shield } from "lucide-react";
import "./Signup.css";

export default function SignUp() {
  // State for flip card
  const [isFlipped, setIsFlipped] = useState(false);
  
  // State for session dropdown
  const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState("Select Session");
  
  // State for password visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [showLoginPassword, setShowLoginPassword] = useState(false);
  
  // State for OTP verification
  const [emailOtp, setEmailOtp] = useState("");
  const [phoneOtp, setPhoneOtp] = useState("");
  const [isEmailVerified, setIsEmailVerified] = useState(false);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);
  
  // State for login OTP
  const [showOtpSection, setShowOtpSection] = useState(false);
  const [loginOtp, setLoginOtp] = useState(["", "", "", "", "", ""]);
  const [isOtpVerified, setIsOtpVerified] = useState(false);
  
  // State for form fields
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    college: "",
    session: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const options = ["2023-2027", "2024-2028", "2025-2029"];
  const dropdownRef = useRef(null);
  const otpInputRefs = useRef([]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle Email OTP Verification
  const handleEmailVerify = () => {
    if (emailOtp.length === 6) {
      setIsEmailVerified(true);
      alert("Email verified successfully!");
    } else {
      alert("Please enter a valid 6-digit OTP");
    }
  };

  // Handle Phone OTP Verification
  const handlePhoneVerify = () => {
    if (phoneOtp.length === 6) {
      setIsPhoneVerified(true);
      alert("Phone number verified successfully!");
    } else {
      alert("Please enter a valid 6-digit OTP");
    }
  };

  // Handle Send OTP (simulated)
  const handleSendEmailOtp = () => {
    if (formData.email) {
      alert(`OTP sent to ${formData.email}`);
    } else {
      alert("Please enter your email first");
    }
  };

  const handleSendPhoneOtp = () => {
    if (formData.phone) {
      alert(`OTP sent to ${formData.phone}`);
    } else {
      alert("Please enter your phone number first");
    }
  };

  // Handle Login OTP
  const handleLoginSendOtp = () => {
    if (loginData.email) {
      setShowOtpSection(true);
      alert(`OTP sent to ${loginData.email}`);
    } else {
      alert("Please enter your email first");
    }
  };

  const handleLoginOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...loginOtp];
      newOtp[index] = value;
      setLoginOtp(newOtp);

      // Auto-focus next input
      if (value && index < 5) {
        otpInputRefs.current[index + 1].focus();
      }
    }
  };

  const handleLoginOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !loginOtp[index] && index > 0) {
      otpInputRefs.current[index - 1].focus();
    }
  };

  const handleLoginOtpVerify = () => {
    const otpString = loginOtp.join("");
    if (otpString.length === 6) {
      setIsOtpVerified(true);
      alert("OTP Verified Successfully!");
      // Here you would typically proceed with login
    } else {
      alert("Please enter all 6 OTP digits");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Check if password and confirm password match
    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    
    // Check if both email and phone are verified
    if (!isEmailVerified) {
      alert("Please verify your email first");
      return;
    }
    if (!isPhoneVerified) {
      alert("Please verify your phone number first");
      return;
    }
    
    try {
      const res = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        alert("Signup Successful");
      } else {
        alert(data.message);
      }

    } catch (error) {
      console.log(error);
      alert("Server Error");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    // Show OTP section instead of directly logging in
    if (!showOtpSection) {
      handleLoginSendOtp();
    } else {
      // Verify OTP and then login
      const otpString = loginOtp.join("");
      if (otpString.length === 6) {
        try {
          const res = await fetch("http://localhost:5000/api/login", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({ ...loginData, otp: otpString }),
          });

          const data = await res.json();

          if (data.success) {
            alert("Login Successful!");
            setLoginData({
              email: "",
              password: "",
            });
            setShowOtpSection(false);
            setLoginOtp(["", "", "", "", "", ""]);
            setIsOtpVerified(false);
          } else {
            alert(data.message);
          }
        } catch (error) {
          console.log(error);
          alert("Server Error");
        }
      } else {
        alert("Please enter all 6 OTP digits");
      }
    }
  };

  return (
    <div className="min-h-screen pt-[100px] pb-[100px] flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4">
      <div className="w-full max-w-4xl perspective">
        <div className={`flip-card relative ${isFlipped ? "flipped" : ""}`}>
          
          {/* FRONT - SIGN UP */}
          <div className="flip-face">
            <div className="w-full rounded-2xl bg-white/95 backdrop-blur-sm shadow-2xl border border-white/20 overflow-hidden">
              
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-5">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 text-white text-xl font-bold">
                    RIH
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      Sign Up
                    </h2>
                    <p className="text-blue-100 text-sm">Create your account at Resilient Institute</p>
                  </div>
                </div>
              </div>

              {/* Form */}
              <form className="p-8" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-4">
                  
                  {/* Name */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* College */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      School/College
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        name="college"
                        value={formData.college}
                        onChange={handleInputChange}
                        placeholder="Your College Name"
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Email with OTP */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                    </div>
                    <div className="flex gap-2 mt-1.5">
                      <input
                        type="text"
                        placeholder="Enter OTP"
                        value={emailOtp}
                        onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="flex-1 rounded-xl border-2 border-gray-200 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-sm"
                        maxLength={6}
                      />
                      <button
                        type="button"
                        onClick={handleSendEmailOtp}
                        className="px-3 py-2 rounded-xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all duration-200 text-sm whitespace-nowrap"
                      >
                        Send OTP
                      </button>
                      <button
                        type="button"
                        onClick={handleEmailVerify}
                        disabled={emailOtp.length !== 6 || isEmailVerified}
                        className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 text-sm whitespace-nowrap ${
                          isEmailVerified 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : emailOtp.length === 6
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/30 cursor-pointer'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {isEmailVerified ? '✓ Verified' : 'Verify'}
                      </button>
                    </div>
                  </div>

                  {/* Phone with OTP */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Phone Number
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="12345...."
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                        maxLength={10}
                      />
                    </div>
                    <div className="flex gap-2 mt-1.5">
                      <input
                        type="text"
                        placeholder="Enter OTP"
                        value={phoneOtp}
                        onChange={(e) => setPhoneOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className="flex-1 rounded-xl border-2 border-gray-200 px-4 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 text-sm"
                        maxLength={6}
                      />
                      <button
                        type="button"
                        onClick={handleSendPhoneOtp}
                        className="px-3 py-2 rounded-xl bg-gray-200 text-gray-700 font-semibold hover:bg-gray-300 transition-all duration-200 text-sm whitespace-nowrap"
                      >
                        Send OTP
                      </button>
                      <button
                        type="button"
                        onClick={handlePhoneVerify}
                        disabled={phoneOtp.length !== 6 || isPhoneVerified}
                        className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 text-sm whitespace-nowrap ${
                          isPhoneVerified 
                            ? 'bg-green-600 text-white hover:bg-green-700' 
                            : phoneOtp.length === 6
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/30 cursor-pointer'
                              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        {isPhoneVerified ? '✓ Verified' : 'Verify'}
                      </button>
                    </div>
                  </div>

                  {/* Password */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="••••••••"
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-12 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Confirm Password
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="Confirm password"
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-12 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Session - Full Width */}
                  <div className="md:col-span-2 relative" ref={dropdownRef}>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Academic Session
                    </label>
                    <div
                      onClick={() => setOpen(!open)}
                      className="w-full rounded-xl border-2 border-gray-200 p-2.5 cursor-pointer bg-white flex justify-between items-center hover:border-blue-500 transition-all duration-200"
                    >
                      <span className={selected === "Select Session" ? "text-gray-400" : "text-gray-700"}>
                        {selected}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
                    </div>

                    {open && (
                      <div className="absolute w-full mt-2 bg-white border-2 border-gray-200 rounded-xl shadow-xl z-10 overflow-hidden">
                        {options.map((item, index) => (
                          <div
                            key={index}
                            onClick={() => {
                              setSelected(item);
                              setOpen(false);
                              setFormData((prev) => ({
                                ...prev,
                                session: item,
                              }));
                            }}
                            className="p-3 cursor-pointer hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-200 flex items-center justify-between"
                          >
                            <span>{item}</span>
                            {selected === item && <Check className="w-4 h-4 text-blue-600" />}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Submit - Full Width */}
                  <div className="md:col-span-2 mt-2">
                    <button
                      type="submit"
                      disabled={!isEmailVerified || !isPhoneVerified}
                      className={`w-full rounded-xl p-3 text-white font-semibold transition-all duration-200 flex items-center justify-center gap-2 group
                        ${isEmailVerified && isPhoneVerified 
                          ? 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:shadow-xl hover:shadow-blue-500/30' 
                          : 'bg-gray-400 cursor-not-allowed'
                        }`}
                    >
                      <span>Create Account</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                    {(!isEmailVerified || !isPhoneVerified) && (
                      <p className="text-xs text-amber-600 mt-1 text-center">
                        Please verify your email and phone number to continue
                      </p>
                    )}
                  </div>

                  {/* Toggle to Login - Full Width */}
                  <div className="md:col-span-2 text-center mt-1">
                    <p className="text-gray-600">
                      Already have an account?{" "}
                      <button
                        type="button"
                        onClick={() => setIsFlipped(true)}
                        className="text-blue-600 font-semibold hover:text-indigo-600 transition-colors duration-200"
                      >
                        Login
                      </button>
                    </p>
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* BACK - LOGIN */}
          <div className="flip-face pt-15 flip-back">
            <div className="w-full rounded-2xl bg-white/95 backdrop-blur-sm shadow-2xl border border-white/20 overflow-hidden">
              
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-5">
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-12 h-12 rounded-full bg-white/20 text-white text-xl font-bold">
                    RIH
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-white">
                      Login
                    </h2>
                    <p className="text-blue-100 text-sm">Welcome back to Resilient Institute</p>
                  </div>
                </div>
              </div>

              {/* Login Form */}
              <form className="p-8 pt-20" onSubmit={handleLogin}>
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="email"
                        name="email"
                        value={loginData.email}
                        onChange={(e) =>
                          setLoginData({
                            ...loginData,
                            email: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                        placeholder="you@example.com"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between mb-1.5">
                      <label className="block text-sm font-semibold text-gray-700">
                        Password
                      </label>
                      <button type="button" className="text-sm text-blue-600 hover:text-indigo-600 transition-colors">
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showLoginPassword ? "text" : "password"}
                        name="password"
                        value={loginData.password}
                        onChange={(e) =>
                          setLoginData({
                            ...loginData,
                            password: e.target.value,
                          })
                        }
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-12 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                        placeholder="••••••••"
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* OTP Section - Shows after clicking Login */}
                  {showOtpSection && (
                    <div className="space-y-3">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">
                          OTP sent to your email
                        </p>
                      </div>
                      
                      {/* 6 OTP Boxes */}
                      <div className="flex justify-center gap-2">
                        {loginOtp.map((digit, index) => (
                          <input
                            key={index}
                            ref={(el) => (otpInputRefs.current[index] = el)}
                            type="text"
                            maxLength={1}
                            value={digit}
                            onChange={(e) => handleLoginOtpChange(index, e.target.value)}
                            onKeyDown={(e) => handleLoginOtpKeyDown(index, e)}
                            className={`w-12 h-12 text-center text-xl font-bold border-2 rounded-xl outline-none transition-all duration-200 focus:ring-2 ${
                              isOtpVerified
                                ? 'border-green-500 bg-green-50 ring-green-200'
                                : digit
                                ? 'border-blue-500 bg-blue-50 ring-blue-200'
                                : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                            }`}
                          />
                        ))}
                      </div>

                      {/* Verify Button */}
                      <button
                        type="button"
                        onClick={handleLoginOtpVerify}
                        disabled={loginOtp.some(digit => digit === '')}
                        className={`w-full rounded-xl p-3 text-white font-semibold transition-all duration-200 ${
                          loginOtp.every(digit => digit !== '')
                            ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:shadow-xl hover:shadow-green-500/30'
                            : 'bg-gray-400 cursor-not-allowed'
                        }`}
                      >
                        Verify
                      </button>
                    </div>
                  )}

                  {/* Login Button */}
                  <button
                    type="submit"
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 flex items-center justify-center gap-2 group"
                  >
                    <span>{showOtpSection ? 'Verify OTP' : 'Login'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setIsFlipped(false);
                      setShowOtpSection(false);
                      setLoginOtp(["", "", "", "", "", ""]);
                      setIsOtpVerified(false);
                    }}
                    className="w-full text-center text-gray-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    Don't have an account?{" "}
                    <span className="font-semibold text-blue-600 hover:text-indigo-600">
                      Create one
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}