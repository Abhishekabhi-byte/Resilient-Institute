"use client";

import { useState, useRef, useEffect } from "react";
import { Eye, EyeOff, Mail, Lock, User, Phone, Building, Calendar, ArrowRight, Shield, ChevronLeft, ChevronRight, AlertCircle } from "lucide-react";
import { useRouter } from "next/navigation";
import "./Signup.css";

export default function SignUp() {
  const router = useRouter();

  // State for flip card - CHANGE: Set initial state to true to show login first
  const [isFlipped, setIsFlipped] = useState(true); // Changed from false to true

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
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // State for form fields
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    confirmPassword: "",
    college: "",
    startYear: "",
    endYear: "",
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  // State for forgot password
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState("");
  const [resetOtp, setResetOtp] = useState(["", "", "", "", "", ""]);
  const [resetNewPassword, setResetNewPassword] = useState("");
  const [resetConfirmPassword, setResetConfirmPassword] = useState("");
  const [showResetPassword, setShowResetPassword] = useState(false);
  const [showResetConfirmPassword, setShowResetConfirmPassword] = useState(false);
  const [isResetOtpSent, setIsResetOtpSent] = useState(false);
  const [isResetOtpVerified, setIsResetOtpVerified] = useState(false);
  const [resetStep, setResetStep] = useState(1); // 1: Enter Email, 2: Verify OTP, 3: Set New Password
  const resetOtpInputRefs = useRef([]);

  // State for validation errors
  const [loginErrors, setLoginErrors] = useState({
    email: "",
    password: "",
  });

  const [resetErrors, setResetErrors] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  // Calendar states
  const [showStartCalendar, setShowStartCalendar] = useState(false);
  const [showEndCalendar, setShowEndCalendar] = useState(false);
  const [currentStartYear, setCurrentStartYear] = useState(new Date().getFullYear());
  const [currentEndYear, setCurrentEndYear] = useState(new Date().getFullYear());

  const otpInputRefs = useRef([]);
  const startCalendarRef = useRef(null);
  const endCalendarRef = useRef(null);

  // Auto-verify email OTP when 6 digits are entered
  useEffect(() => {
    if (emailOtp.length === 6) {
      setIsEmailVerified(true);
    } else {
      setIsEmailVerified(false);
    }
  }, [emailOtp]);

  // Auto-verify phone OTP when 6 digits are entered
  useEffect(() => {
    if (phoneOtp.length === 6) {
      setIsPhoneVerified(true);
    } else {
      setIsPhoneVerified(false);
    }
  }, [phoneOtp]);

  // Close calendars when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (startCalendarRef.current && !startCalendarRef.current.contains(event.target)) {
        setShowStartCalendar(false);
      }
      if (endCalendarRef.current && !endCalendarRef.current.contains(event.target)) {
        setShowEndCalendar(false);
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
  const handleLoginSendOtp = async () => {
    // Validate email
    if (!loginData.email) {
      setLoginErrors({ ...loginErrors, email: "Email is required" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(loginData.email)) {
      setLoginErrors({ ...loginErrors, email: "Please enter a valid email" });
      return;
    }

    // Validate password
    if (!loginData.password) {
      setLoginErrors({ ...loginErrors, password: "Password is required" });
      return;
    }
    if (loginData.password.length < 6) {
      setLoginErrors({ ...loginErrors, password: "Password must be at least 6 characters" });
      return;
    }

    setLoginErrors({ email: "", password: "" });

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(loginData)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('tempLoginData', JSON.stringify(data.data));
        setShowOtpSection(true);
        alert(`OTP sent to ${loginData.email}`);
      } else {
        setLoginErrors({ ...loginErrors, password: data.message || "Invalid credentials" });
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginErrors({ ...loginErrors, password: "An error occurred during login. Please try again." });
    }
  };

  const handleLoginOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...loginOtp];
      newOtp[index] = value;
      setLoginOtp(newOtp);

      if (value && index < 5) {
        otpInputRefs.current[index + 1].focus();
      }

      if (index === 5 && value) {
        const otpString = newOtp.join("");
        if (otpString.length === 6) {
          handleLoginOtpVerify(otpString);
        }
      }
    }
  };

  const handleLoginOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !loginOtp[index] && index > 0) {
      otpInputRefs.current[index - 1].focus();
    }
  };

  const handleLoginOtpVerify = (otpString) => {
    setIsOtpVerified(true);

    const tempUserData = localStorage.getItem('tempLoginData');
    let userData = null;

    if (tempUserData) {
      userData = JSON.parse(tempUserData);
      localStorage.removeItem('tempLoginData');

      // Ensure role and loginTime properties are present for the app context
      userData = {
        ...userData,
        role: "Student",
        loginTime: new Date().toISOString()
      };
    } else {
      userData = {
        id: `USER-${Math.floor(Math.random() * 9000) + 1000}`,
        name: loginData.email.split('@')[0] || "Student",
        email: loginData.email,
        phone: "9876543210",
        college: "Sample College",
        session: "2024-2028",
        role: "Student",
        loginTime: new Date().toISOString()
      };
    }

    localStorage.setItem('userData', JSON.stringify(userData));
    localStorage.setItem('authToken', 'dummy-token-12345');
    localStorage.setItem('openProfileDropdown', 'true');

    setIsLoggedIn(true);

    setTimeout(() => {
      router.push('/Apply_now');
    }, 1000);
  };

  // Handle Forgot Password Functions
  const handleForgotPassword = () => {
    setShowForgotPassword(true);
    setResetStep(1);
    setIsResetOtpSent(false);
    setIsResetOtpVerified(false);
    setResetErrors({ email: "", otp: "", newPassword: "", confirmPassword: "" });
  };

  const handleSendResetOtp = () => {
    // Validate email
    if (!resetEmail) {
      setResetErrors({ ...resetErrors, email: "Email is required" });
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(resetEmail)) {
      setResetErrors({ ...resetErrors, email: "Please enter a valid email" });
      return;
    }

    setResetErrors({ ...resetErrors, email: "" });
    setIsResetOtpSent(true);
    setResetStep(2);
    alert(`Password reset OTP sent to ${resetEmail}`);
  };

  const handleResetOtpChange = (index, value) => {
    if (value.length <= 1 && /^\d*$/.test(value)) {
      const newOtp = [...resetOtp];
      newOtp[index] = value;
      setResetOtp(newOtp);

      if (value && index < 5) {
        resetOtpInputRefs.current[index + 1].focus();
      }

      if (index === 5 && value) {
        const otpString = newOtp.join("");
        if (otpString.length === 6) {
          handleResetOtpVerify(otpString);
        }
      }
    }
  };

  const handleResetOtpKeyDown = (index, e) => {
    if (e.key === "Backspace" && !resetOtp[index] && index > 0) {
      resetOtpInputRefs.current[index - 1].focus();
    }
  };

  const handleResetOtpVerify = (otpString) => {
    setIsResetOtpVerified(true);
    setResetStep(3);
    alert("OTP Verified! Please set your new password.");
  };

  const handleResetPassword = () => {
    // Validate new password
    if (!resetNewPassword) {
      setResetErrors({ ...resetErrors, newPassword: "New password is required" });
      return;
    }
    if (resetNewPassword.length < 6) {
      setResetErrors({ ...resetErrors, newPassword: "Password must be at least 6 characters" });
      return;
    }

    // Validate confirm password
    if (!resetConfirmPassword) {
      setResetErrors({ ...resetErrors, confirmPassword: "Please confirm your password" });
      return;
    }
    if (resetNewPassword !== resetConfirmPassword) {
      setResetErrors({ ...resetErrors, confirmPassword: "Passwords do not match" });
      return;
    }

    setResetErrors({ email: "", otp: "", newPassword: "", confirmPassword: "" });
    alert("Password reset successfully! Please login with your new password.");

    // Close forgot password modal and reset states
    setShowForgotPassword(false);
    setResetEmail("");
    setResetOtp(["", "", "", "", "", ""]);
    setResetNewPassword("");
    setResetConfirmPassword("");
    setIsResetOtpSent(false);
    setIsResetOtpVerified(false);
    setResetStep(1);
  };

  // Calendar functions for Start Year
  const handleStartYearSelect = (year) => {
    if (formData.endYear && parseInt(year) >= parseInt(formData.endYear)) {
      alert("Start year must be less than end year");
      return;
    }
    setFormData({ ...formData, startYear: year.toString() });
    setShowStartCalendar(false);
  };

  const handleEndYearSelect = (year) => {
    if (formData.startYear && parseInt(year) <= parseInt(formData.startYear)) {
      alert("End year must be greater than start year");
      return;
    }
    setFormData({ ...formData, endYear: year.toString() });
    setShowEndCalendar(false);
  };

  const handleStartYearChange = (direction) => {
    setCurrentStartYear(currentStartYear + direction);
  };

  const handleEndYearChange = (direction) => {
    setCurrentEndYear(currentEndYear + direction);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    if (!isEmailVerified) {
      alert("Please verify your email first");
      return;
    }
    if (!isPhoneVerified) {
      alert("Please verify your phone number first");
      return;
    }

    if (!formData.startYear || !formData.endYear) {
      alert("Please select both start and end years");
      return;
    }
    if (parseInt(formData.startYear) >= parseInt(formData.endYear)) {
      alert("End year must be greater than start year");
      return;
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      password: formData.password,
      college: formData.college,
      otp: emailOtp || phoneOtp || "123456",
      session: `${formData.startYear}-${formData.endYear}`
    };

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok && data.success) {
        const userData = {
          ...data.data,
          role: "Student",
          signupTime: new Date().toISOString()
        };

        localStorage.setItem('userData', JSON.stringify(userData));
        localStorage.setItem('authToken', 'dummy-token-12345');
        localStorage.setItem('openProfileDropdown', 'true');

        alert("Signup Successful!");
        router.push('/Apply_now');
      } else {
        alert(data.message || "Failed to create account. Please try again.");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("An error occurred during signup. Please try again later.");
    }
  };

  // Handle Login - Shows OTP section
  const handleLogin = (e) => {
    e.preventDefault();
    if (!showOtpSection) {
      handleLoginSendOtp();
    }
  };

  // Generate year range for calendar (show 12 years)
  const getYearRange = (baseYear) => {
    const years = [];
    for (let i = baseYear - 5; i <= baseYear + 6; i++) {
      years.push(i);
    }
    return years;
  };

  return (
    <div className="min-h-screen pt-[100px] pb-[100px] flex items-center justify-center bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 p-4">
      <div className="w-full max-w-4xl perspective">
        <div className={`flip-card relative ${isFlipped ? "flipped" : ""}`}>

          {/* FRONT - SIGN UP (NOW THIS IS THE BACK FACE - SHOWN SECOND) */}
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
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="John Doe"
                        required
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* College */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      School/College <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="text"
                        name="college"
                        value={formData.college}
                        onChange={handleInputChange}
                        placeholder="Your College Name"
                        required
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                    </div>
                  </div>

                  {/* Email with OTP */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="you@example.com"
                        required
                        className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
                      />
                    </div>
                    <div className="flex gap-2 mt-1.5">
                      <input
                        type="text"
                        placeholder="Enter OTP"
                        value={emailOtp}
                        onChange={(e) => setEmailOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                        className={`flex-1 rounded-xl border-2 px-4 py-2 outline-none focus:ring-2 transition-all duration-200 text-sm ${isEmailVerified
                            ? 'border-green-500 bg-green-50 ring-green-200'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
                          }`}
                        maxLength={6}
                        disabled={isEmailVerified}
                        required
                      />
                      <button
                        type="button"
                        onClick={handleSendEmailOtp}
                        disabled={isEmailVerified}
                        className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 text-sm whitespace-nowrap ${isEmailVerified
                            ? 'bg-green-600 text-white cursor-default'
                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/30'
                          }`}
                      >
                        {isEmailVerified ? '✓ Verified' : 'Send OTP'}
                      </button>
                    </div>
                    {isEmailVerified && (
                      <p className="text-xs text-green-600 mt-1">✓ Email verified successfully</p>
                    )}
                  </div>

                  {/* Phone with OTP */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="12345...."
                        required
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
                        className={`flex-1 rounded-xl border-2 px-4 py-2 outline-none focus:ring-2 transition-all duration-200 text-sm ${isPhoneVerified
                            ? 'border-green-500 bg-green-50 ring-green-200'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-blue-500/20'
                          }`}
                        maxLength={6}
                        disabled={isPhoneVerified}
                        required
                      />
                      <button
                        type="button"
                        onClick={handleSendPhoneOtp}
                        disabled={isPhoneVerified}
                        className={`px-4 py-2 rounded-xl font-semibold transition-all duration-200 text-sm whitespace-nowrap ${isPhoneVerified
                            ? 'bg-green-600 text-white cursor-default'
                            : 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-lg hover:shadow-blue-500/30'
                          }`}
                      >
                        {isPhoneVerified ? '✓ Verified' : 'Send OTP'}
                      </button>
                    </div>
                    {isPhoneVerified && (
                      <p className="text-xs text-green-600 mt-1">✓ Phone verified successfully</p>
                    )}
                  </div>

                  {/* Password */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        value={formData.password}
                        onChange={handleInputChange}
                        placeholder="••••••••"
                        required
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
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showConfirmPassword ? "text" : "password"}
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="Confirm password"
                        required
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

                  {/* Academic Session - Start Year and End Year with Calendars */}
                  <div className="md:col-span-2">
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Academic Session <span className="text-red-500">*</span>
                    </label>
                    <div className="grid grid-cols-2 gap-4">
                      {/* Start Year */}
                      <div className="relative" ref={startCalendarRef}>
                        <div
                          onClick={() => setShowStartCalendar(!showStartCalendar)}
                          className="relative cursor-pointer"
                        >
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 z-10" />
                          <input
                            type="text"
                            value={formData.startYear}
                            placeholder="Start Year"
                            readOnly
                            required
                            className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 cursor-pointer bg-white"
                          />
                        </div>

                        {showStartCalendar && (
                          <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 w-64">
                            <div className="p-4">
                              <div className="flex items-center justify-between mb-4">
                                <button
                                  type="button"
                                  onClick={() => handleStartYearChange(-1)}
                                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                                </button>
                                <span className="font-semibold text-gray-800">
                                  {currentStartYear}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleStartYearChange(1)}
                                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                  <ChevronRight className="w-5 h-5 text-gray-600" />
                                </button>
                              </div>
                              <div className="grid grid-cols-3 gap-2">
                                {getYearRange(currentStartYear).map((year) => (
                                  <button
                                    key={year}
                                    type="button"
                                    onClick={() => handleStartYearSelect(year)}
                                    className={`py-2 px-3 rounded-lg transition-all duration-200 text-sm font-medium ${year === parseInt(formData.startYear)
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : year === parseInt(formData.endYear)
                                          ? 'bg-red-50 text-red-600 hover:bg-red-100 cursor-not-allowed opacity-50'
                                          : year > parseInt(formData.endYear) && formData.endYear
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            : 'hover:bg-blue-50 hover:text-blue-600 text-gray-700'
                                      }`}
                                    disabled={
                                      (formData.endYear && year >= parseInt(formData.endYear)) ||
                                      year === parseInt(formData.endYear)
                                    }
                                  >
                                    {year}
                                  </button>
                                ))}
                              </div>
                              <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between text-xs text-gray-500">
                                <span>Selected: {formData.startYear || 'None'}</span>
                                {formData.endYear && (
                                  <span className="text-red-500">End: {formData.endYear}</span>
                                )}
                              </div>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* End Year */}
                      <div className="relative" ref={endCalendarRef}>
                        <div
                          onClick={() => setShowEndCalendar(!showEndCalendar)}
                          className="relative cursor-pointer"
                        >
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4 z-10" />
                          <input
                            type="text"
                            value={formData.endYear}
                            placeholder="End Year"
                            readOnly
                            required
                            className="w-full rounded-xl border-2 border-gray-200 pl-10 pr-4 py-2.5 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200 cursor-pointer bg-white"
                          />
                        </div>

                        {showEndCalendar && (
                          <div className="absolute top-full left-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 w-64">
                            <div className="p-4">
                              <div className="flex items-center justify-between mb-4">
                                <button
                                  type="button"
                                  onClick={() => handleEndYearChange(-1)}
                                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                  <ChevronLeft className="w-5 h-5 text-gray-600" />
                                </button>
                                <span className="font-semibold text-gray-800">
                                  {currentEndYear}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => handleEndYearChange(1)}
                                  className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                                >
                                  <ChevronRight className="w-5 h-5 text-gray-600" />
                                </button>
                              </div>
                              <div className="grid grid-cols-3 gap-2">
                                {getYearRange(currentEndYear).map((year) => (
                                  <button
                                    key={year}
                                    type="button"
                                    onClick={() => handleEndYearSelect(year)}
                                    className={`py-2 px-3 rounded-lg transition-all duration-200 text-sm font-medium ${year === parseInt(formData.endYear)
                                        ? 'bg-blue-600 text-white shadow-md'
                                        : year === parseInt(formData.startYear)
                                          ? 'bg-green-50 text-green-600 hover:bg-green-100 cursor-not-allowed opacity-50'
                                          : year < parseInt(formData.startYear) && formData.startYear
                                            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                            : 'hover:bg-blue-50 hover:text-blue-600 text-gray-700'
                                      }`}
                                    disabled={
                                      (formData.startYear && year <= parseInt(formData.startYear)) ||
                                      year === parseInt(formData.startYear)
                                    }
                                  >
                                    {year}
                                  </button>
                                ))}
                              </div>
                              <div className="mt-3 pt-3 border-t border-gray-100 flex justify-between text-xs text-gray-500">
                                <span className="text-green-600">Start: {formData.startYear || 'None'}</span>
                                <span>Selected: {formData.endYear || 'None'}</span>
                              </div>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                    {formData.startYear && formData.endYear && (
                      <p className="text-xs text-blue-600 mt-1 font-semibold">
                        Session: {formData.startYear} - {formData.endYear}
                      </p>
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
                        Please enter the OTP sent to your email and phone
                      </p>
                    )}
                  </div>

                  {/* Toggle to Login - Full Width - CHANGED: Now goes to login form */}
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

          {/* BACK - LOGIN (NOW THIS IS THE FRONT FACE - SHOWN FIRST) */}
          <div className="flip-face flip-back">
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

              {/* Login Form - Full Name removed */}
              <form className="p-8 pt-12" onSubmit={handleLogin}>
                <div className="space-y-4">

                  {/* Email Address - NOW FIRST */}
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="email"
                        name="email"
                        value={loginData.email}
                        onChange={(e) => {
                          setLoginData({
                            ...loginData,
                            email: e.target.value,
                          });
                          setLoginErrors({ ...loginErrors, email: "" });
                        }}
                        className={`w-full rounded-xl border-2 pl-10 pr-4 py-2.5 outline-none transition-all duration-200 ${loginErrors.email
                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                          }`}
                        placeholder="you@example.com"
                        required
                      />
                      {loginErrors.email && (
                        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {loginErrors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Password - NOW SECOND */}
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <label className="block text-sm font-semibold text-gray-700">
                        Password <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={handleForgotPassword}
                        className="text-sm text-blue-600 hover:text-indigo-600 transition-colors font-medium"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showLoginPassword ? "text" : "password"}
                        name="password"
                        value={loginData.password}
                        onChange={(e) => {
                          setLoginData({
                            ...loginData,
                            password: e.target.value,
                          });
                          setLoginErrors({ ...loginErrors, password: "" });
                        }}
                        className={`w-full rounded-xl border-2 pl-10 pr-12 py-2.5 outline-none transition-all duration-200 ${loginErrors.password
                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                          }`}
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowLoginPassword(!showLoginPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showLoginPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      {loginErrors.password && (
                        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {loginErrors.password}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* OTP Section - Shows after clicking Login */}
                  {showOtpSection && (
                    <div className="space-y-3">
                      <div className="text-center">
                        <p className="text-sm text-gray-600">
                          Enter OTP sent to your email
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
                            className={`w-12 h-12 text-center text-xl font-bold border-2 rounded-xl outline-none transition-all duration-200 focus:ring-2 ${isOtpVerified
                                ? 'border-green-500 bg-green-50 ring-green-200'
                                : digit
                                  ? 'border-blue-500 bg-blue-50 ring-blue-200'
                                  : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                              }`}
                            disabled={isOtpVerified}
                            required
                          />
                        ))}
                      </div>
                      {isOtpVerified && (
                        <div className="text-center">
                          <p className="text-green-600 text-sm font-semibold">
                            ✓ OTP Verified! Redirecting...
                          </p>
                          <div className="mt-2 flex justify-center">
                            <div className="w-6 h-6 border-2 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Login Button */}
                  <button
                    type="submit"
                    disabled={isOtpVerified}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 flex items-center justify-center gap-2 group disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>{showOtpSection ? 'Verifying...' : 'Login'}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>

                  {/* Link to Sign Up - flips to show signup */}
                  <button
                    type="button"
                    onClick={() => {
                      setIsFlipped(false);
                      setShowOtpSection(false);
                      setLoginOtp(["", "", "", "", "", ""]);
                      setIsOtpVerified(false);
                      setLoginErrors({ email: "", password: "" });
                    }}
                    className="w-full text-center text-gray-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    Don't have an account?{" "}
                    <span className="font-semibold text-blue-600 hover:text-indigo-600">
                      Sign Up
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-md w-full shadow-2xl overflow-hidden">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-bold text-white">Reset Password</h3>
                  <p className="text-blue-100 text-sm">
                    {resetStep === 1 && "Enter your email to receive OTP"}
                    {resetStep === 2 && "Enter the OTP sent to your email"}
                    {resetStep === 3 && "Set your new password"}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setShowForgotPassword(false);
                    setResetEmail("");
                    setResetOtp(["", "", "", "", "", ""]);
                    setResetNewPassword("");
                    setResetConfirmPassword("");
                    setIsResetOtpSent(false);
                    setIsResetOtpVerified(false);
                    setResetStep(1);
                    setResetErrors({ email: "", otp: "", newPassword: "", confirmPassword: "" });
                  }}
                  className="text-white hover:text-blue-100 transition-colors"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {resetStep === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type="email"
                        value={resetEmail}
                        onChange={(e) => {
                          setResetEmail(e.target.value);
                          setResetErrors({ ...resetErrors, email: "" });
                        }}
                        className={`w-full rounded-xl border-2 pl-10 pr-4 py-2.5 outline-none transition-all duration-200 ${resetErrors.email
                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                          }`}
                        placeholder="you@example.com"
                        required
                      />
                      {resetErrors.email && (
                        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {resetErrors.email}
                        </p>
                      )}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleSendResetOtp}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200"
                  >
                    Send OTP
                  </button>
                </div>
              )}

              {resetStep === 2 && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Enter OTP <span className="text-red-500">*</span>
                    </label>
                    <div className="flex justify-center gap-2">
                      {resetOtp.map((digit, index) => (
                        <input
                          key={index}
                          ref={(el) => (resetOtpInputRefs.current[index] = el)}
                          type="text"
                          maxLength={1}
                          value={digit}
                          onChange={(e) => handleResetOtpChange(index, e.target.value)}
                          onKeyDown={(e) => handleResetOtpKeyDown(index, e)}
                          className={`w-12 h-12 text-center text-xl font-bold border-2 rounded-xl outline-none transition-all duration-200 focus:ring-2 ${isResetOtpVerified
                              ? 'border-green-500 bg-green-50 ring-green-200'
                              : digit
                                ? 'border-blue-500 bg-blue-50 ring-blue-200'
                                : 'border-gray-200 focus:border-blue-500 focus:ring-blue-200'
                            }`}
                          disabled={isResetOtpVerified}
                          required
                        />
                      ))}
                    </div>
                    {resetErrors.otp && (
                      <p className="text-xs text-red-500 mt-1 text-center flex items-center justify-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        {resetErrors.otp}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      const otpString = resetOtp.join("");
                      if (otpString.length === 6) {
                        handleResetOtpVerify(otpString);
                      } else {
                        setResetErrors({ ...resetErrors, otp: "Please enter complete OTP" });
                      }
                    }}
                    disabled={isResetOtpVerified}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isResetOtpVerified ? '✓ Verified' : 'Verify OTP'}
                  </button>
                </div>
              )}

              {resetStep === 3 && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      New Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showResetPassword ? "text" : "password"}
                        value={resetNewPassword}
                        onChange={(e) => {
                          setResetNewPassword(e.target.value);
                          setResetErrors({ ...resetErrors, newPassword: "" });
                        }}
                        className={`w-full rounded-xl border-2 pl-10 pr-12 py-2.5 outline-none transition-all duration-200 ${resetErrors.newPassword
                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                          }`}
                        placeholder="••••••••"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowResetPassword(!showResetPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showResetPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      {resetErrors.newPassword && (
                        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {resetErrors.newPassword}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label className="mb-1.5 block text-sm font-semibold text-gray-700">
                      Confirm Password <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                      <input
                        type={showResetConfirmPassword ? "text" : "password"}
                        value={resetConfirmPassword}
                        onChange={(e) => {
                          setResetConfirmPassword(e.target.value);
                          setResetErrors({ ...resetErrors, confirmPassword: "" });
                        }}
                        className={`w-full rounded-xl border-2 pl-10 pr-12 py-2.5 outline-none transition-all duration-200 ${resetErrors.confirmPassword
                            ? 'border-red-500 focus:border-red-500 focus:ring-2 focus:ring-red-500/20'
                            : 'border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20'
                          }`}
                        placeholder="Confirm password"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowResetConfirmPassword(!showResetConfirmPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                      >
                        {showResetConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                      {resetErrors.confirmPassword && (
                        <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          {resetErrors.confirmPassword}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleResetPassword}
                    className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-3 text-white font-semibold hover:shadow-xl hover:shadow-blue-500/30 transition-all duration-200"
                  >
                    Reset Password
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}