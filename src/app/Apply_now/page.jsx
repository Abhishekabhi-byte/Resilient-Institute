"use client";
import React, { useState, useEffect, useCallback } from 'react';
import { 
  User, 
  Mail, 
  Phone, 
  Calendar, 
  Home, 
  School, 
  GraduationCap, 
  CalendarCheck, 
  Percent, 
  Briefcase, 
  Clock, 
  FileText, 
  Camera, 
  Send,
  Users,
  FileUp,
  Pencil,
  CheckCircle,
  Sparkles,
  Rocket,
  Award,
  Target,
  Shield
} from 'lucide-react';

// Extracted outside the main component so React doesn't re-create it on every render
const FormField = ({ 
  label, 
  name, 
  type = 'text', 
  placeholder, 
  required = false, 
  icon: Icon, 
  options = [], 
  value, 
  error, 
  focusedField, 
  onChange, 
  onFocus, 
  onBlur, 
  maxLength,
  minLength,
  pattern,
  ...props 
}) => {
  // Handle number input to only allow digits
  const handleNumberInput = (e) => {
    const { value } = e.target;
    // Only allow digits
    const numericValue = value.replace(/\D/g, '');
    e.target.value = numericValue;
    onChange(e);
  };

  return (
    <div className="space-y-1.5">
      {type !== 'checkbox' && (
        <label htmlFor={name} className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          {Icon && <Icon className="w-4 h-4 text-blue-600" />}
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}
      
      {type === 'select' ? (
        <select
          id={name}
          name={name}
          value={value || ''}
          onChange={onChange}
          onFocus={() => onFocus(name)}
          onBlur={onBlur}
          className={`w-full px-4 py-3 border-2 rounded-xl text-sm transition-all duration-300 bg-white
            ${error 
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
              : focusedField === name 
                ? 'border-blue-500 shadow-lg shadow-blue-100' 
                : 'border-gray-200 hover:border-blue-300'
            } focus:outline-none focus:ring-4`}
          {...props}
        >
          <option value="">— Select —</option>
          {options.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea
          id={name}
          name={name}
          value={value || ''}
          onChange={onChange}
          onFocus={() => onFocus(name)}
          onBlur={onBlur}
          rows={4}
          className={`w-full px-4 py-3 border-2 rounded-xl text-sm transition-all duration-300 resize-y bg-white
            ${error 
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
              : focusedField === name 
                ? 'border-blue-500 shadow-lg shadow-blue-100' 
                : 'border-gray-200 hover:border-blue-300'
            } focus:outline-none focus:ring-4`}
          placeholder={placeholder}
          {...props}
        />
      ) : type === 'file' ? (
        <div className="relative">
          <input
            id={name}
            name={name}
            type="file"
            onChange={onChange}
            className={`w-full px-4 py-3 border-2 rounded-xl text-sm transition-all duration-300 cursor-pointer bg-white
              ${error 
                ? 'border-red-400 focus:border-red-500' 
                : 'border-gray-200 hover:border-blue-300 focus:border-blue-500'
              } focus:outline-none focus:ring-4 focus:ring-blue-200 
              file:mr-4 file:py-2 file:px-6 file:rounded-lg file:border-0 file:text-sm file:font-semibold 
              file:bg-blue-600 file:text-white 
              hover:file:bg-blue-700 file:transition-all file:duration-300`}
            {...props}
          />
          {value && (
            <span className="absolute right-3 top-3 text-xs text-blue-600 bg-blue-50 px-3 py-1 rounded-full font-medium">
              ✓ Uploaded
            </span>
          )}
        </div>
      ) : type === 'radio' ? (
        <div className="flex gap-6 pt-1 flex-wrap">
          {options.map(opt => (
            <label key={opt.value} className="flex items-center gap-2 text-sm cursor-pointer group">
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={value === opt.value}
                onChange={onChange}
                className="w-4 h-4 accent-blue-600"
              />
              <span className="group-hover:text-blue-600 transition-colors">{opt.label}</span>
            </label>
          ))}
        </div>
      ) : type === 'checkbox' ? (
        <div className="flex items-center gap-3 pt-1">
          <input
            id={name}
            name={name}
            type="checkbox"
            checked={value || false}
            onChange={onChange}
            className="w-5 h-5 accent-blue-600 rounded border-gray-300 focus:ring-blue-400"
            {...props}
          />
          <label htmlFor={name} className="text-sm text-gray-700 cursor-pointer hover:text-blue-600 transition-colors">
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        </div>
      ) : (
        <input
          id={name}
          name={name}
          type={type === 'number' ? 'text' : type}
          value={value || ''}
          onChange={type === 'number' || name === 'phone' || name === 'aadhaar' ? handleNumberInput : onChange}
          onFocus={() => onFocus(name)}
          onBlur={onBlur}
          className={`w-full px-4 py-3 border-2 rounded-xl text-sm transition-all duration-300 bg-white
            ${error 
              ? 'border-red-400 focus:border-red-500 focus:ring-red-200' 
              : focusedField === name 
                ? 'border-blue-500 shadow-lg shadow-blue-100' 
                : 'border-gray-200 hover:border-blue-300'
            } focus:outline-none focus:ring-4`}
          placeholder={placeholder}
          maxLength={maxLength}
          inputMode={type === 'number' || name === 'phone' || name === 'aadhaar' ? 'numeric' : 'text'}
          {...props}
        />
      )}
      
      {error && (
        <p className="text-red-500 text-xs mt-1 flex items-center gap-1">
          <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
          {error}
        </p>
      )}
    </div>
  );
};

const InternshipRegistrationForm = () => {
  const [formData, setFormData] = useState({
    studentName: '',        
    guardianName: '',       
    guardianRelationship: '', 
    dob: '',
    gender: '',
    email: '',
    phone: '',
    address: '',
    college: '',
    course: '',
    year: '',
    cgpa: '',
    educationCourse: '',    
    duration: '',
    skills: '',
    why: '',
    marksheet: null,       
    photo: null,
    aadhaar: '',           
    terms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [focusedField, setFocusedField] = useState('');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleChange = useCallback((e) => {
    const { name, value, type, checked, files } = e.target;
    
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else if (type === 'checkbox') {
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }));
    } else {
      // For phone and aadhaar, ensure only digits
      let sanitizedValue = value;
      if (name === 'phone' || name === 'aadhaar') {
        sanitizedValue = value.replace(/\D/g, '');
      }
      setFormData(prev => ({
        ...prev,
        [name]: sanitizedValue
      }));
    }
    
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  }, [errors]);

  const handleFocus = useCallback((name) => {
    setFocusedField(name);
  }, []);

  const handleBlur = useCallback(() => {
    setFocusedField('');
  }, []);

  const validateForm = useCallback(() => {
    const newErrors = {};
    
    if (!formData.studentName?.trim()) newErrors.studentName = 'Student name is required';
    if (!formData.guardianName?.trim()) newErrors.guardianName = 'Guardian name is required';
    if (!formData.guardianRelationship?.trim()) newErrors.guardianRelationship = 'Relationship with guardian is required';
    if (!formData.dob) newErrors.dob = 'Date of birth is required';
    if (!formData.gender) newErrors.gender = 'Please select a gender';
    
    if (!formData.aadhaar) {
      newErrors.aadhaar = 'Aadhaar number is required';
    } else if (!/^\d{12}$/.test(formData.aadhaar)) {
      newErrors.aadhaar = 'Please enter a valid 12-digit Aadhaar number';
    }
    
    if (!formData.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }
    
    if (!formData.phone) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }
    
    if (!formData.college?.trim()) newErrors.college = 'College name is required';
    if (!formData.course?.trim()) newErrors.course = 'Course is required';
    if (!formData.year) newErrors.year = 'Year of study is required';
    
    if (!formData.educationCourse) newErrors.educationCourse = 'Please select a course';
    if (!formData.duration) newErrors.duration = 'Please select duration';
    if (!formData.skills?.trim()) newErrors.skills = 'Skills are required';
    
    if (!formData.marksheet) newErrors.marksheet = 'Please upload your marksheet';
    if (!formData.photo) newErrors.photo = 'Please upload your photo';
    
    if (formData.marksheet && formData.marksheet.size > 5 * 1024 * 1024) {
      newErrors.marksheet = 'File size must be less than 5MB';
    }
    if (formData.photo && formData.photo.size > 2 * 1024 * 1024) {
      newErrors.photo = 'File size must be less than 2MB';
    }
    
    if (formData.marksheet) {
      const validTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      if (!validTypes.includes(formData.marksheet.type)) {
        newErrors.marksheet = 'Please upload PDF, DOC, or DOCX file';
      }
    }
    if (formData.photo) {
      const validImageTypes = ['image/jpeg', 'image/png', 'image/jpg'];
      if (!validImageTypes.includes(formData.photo.type)) {
        newErrors.photo = 'Please upload JPG or PNG image';
      }
    }

    if (!formData.terms) newErrors.terms = 'You must agree to the terms';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData]);

  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      const firstErrorField = Object.keys(errors)[0];
      const element = document.querySelector(`[name="${firstErrorField}"]`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.focus();
      }
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      setSubmitSuccess(true);
      
      setTimeout(() => {
        setFormData({
          studentName: '',        
          guardianName: '',       
          guardianRelationship: '', 
          dob: '',
          gender: '',
          email: '',
          phone: '',
          address: '',
          college: '',
          course: '',
          year: '',
          cgpa: '',
          educationCourse: '',    
          duration: '',
          skills: '',
          why: '',
          marksheet: null,       
          photo: null,
          aadhaar: '',           
          terms: false
        });
        setSubmitSuccess(false);
        setIsSubmitting(false);
      }, 3000);
      
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
      alert('Something went wrong. Please try again.');
    }
  }, [validateForm, errors]);

  if (!isMounted) {
    return null;
  }

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="bg-white max-w-md w-full rounded-3xl p-12 text-center shadow-2xl">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-full blur-2xl opacity-20 animate-pulse"></div>
            <div className="relative w-24 h-24 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-3">
            Registration Successful!
          </h2>
          <p className="text-gray-600">Your registration form has been submitted. We'll contact you soon.</p>
          <div className="mt-6 flex justify-center gap-2">
            <Sparkles className="w-5 h-5 text-blue-500 animate-bounce" />
            <Sparkles className="w-5 h-5 text-indigo-500 animate-bounce delay-100" />
            <Sparkles className="w-5 h-5 text-blue-500 animate-bounce delay-200" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-[100px] pb-[60px] min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 px-4 relative overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-8">
          <div className="relative bg-gradient-to-r from-blue-700 via-indigo-700 to-blue-800 rounded-2xl p-6 shadow-2xl border border-white/20">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 rounded-2xl blur-xl opacity-30"></div>
            <div className="relative flex items-center gap-4">
              <div className="p-3 bg-white/20 backdrop-blur-sm rounded-2xl border border-white/20">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl md:text-3xl font-bold text-white flex items-center gap-2">
                  Resilient Institute of Hydraulic Registration Form
                  <Sparkles className="w-5 h-5 text-yellow-300" />
                </h1>
                <p className="text-sm text-blue-100 mt-1">Build a Strong Foundation For a Successful Career</p>
              </div>
              <div className="hidden md:flex gap-3">
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 border border-white/20">
                  <Award className="w-6 h-6 text-yellow-300" />
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 border border-white/20">
                  <Target className="w-6 h-6 text-green-300" />
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-2 border border-white/20">
                  <Shield className="w-6 h-6 text-blue-200" />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl p-6 md:p-10 border border-white/30">
          <form onSubmit={handleSubmit} className="space-y-8">
            <section className="relative">
              <div className="absolute -top-3 left-4 bg-white px-4 rounded-full">
                <h2 className="flex items-center gap-2 text-lg font-bold text-blue-700">
                  <User className="w-5 h-5 text-blue-600" />
                  Personal Information
                </h2>
              </div>
              <div className="border-2 border-blue-100 rounded-2xl p-6 pt-8 bg-white/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField
                    label="Student Name"
                    name="studentName"
                    placeholder="e.g. John Doe"
                    required
                    icon={User}
                    value={formData.studentName}
                    error={errors.studentName}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Guardian Name"
                    name="guardianName"
                    placeholder="e.g. Jane Doe"
                    required
                    icon={User}
                    value={formData.guardianName}
                    error={errors.guardianName}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Relationship with Guardian"
                    name="guardianRelationship"
                    placeholder="e.g. Father, Mother, Uncle, Aunt"
                    required
                    icon={User}
                    value={formData.guardianRelationship}
                    error={errors.guardianRelationship}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Date of Birth"
                    name="dob"
                    type="date"
                    required
                    icon={Calendar}
                    value={formData.dob}
                    error={errors.dob}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Gender"
                    name="gender"
                    type="radio"
                    required
                    icon={Users}
                    options={[
                      { value: 'Male', label: 'Male' },
                      { value: 'Female', label: 'Female' },
                      { value: 'Other', label: 'Other' }
                    ]}
                    value={formData.gender}
                    error={errors.gender}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Email Address"
                    name="email"
                    type="email"
                    placeholder="student@example.com"
                    required
                    icon={Mail}
                    value={formData.email}
                    error={errors.email}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Phone Number"
                    name="phone"
                    type="number"
                    placeholder="9876543210"
                    required
                    icon={Phone}
                    value={formData.phone}
                    error={errors.phone}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    maxLength={10}
                    minLength={10}
                  />
                  <FormField
                    label="UID Number (Aadhaar Number)"
                    name="aadhaar"
                    type="number"
                    placeholder="Enter 12-digit Aadhaar Number"
                    required
                    icon={Shield}
                    value={formData.aadhaar}
                    error={errors.aadhaar}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    maxLength={12}
                    minLength={12}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      label="Current Address / Permanent Address"
                      name="address"
                      type="textarea"
                      placeholder="Street, City, State, ZIP"
                      icon={Home}
                      value={formData.address}
                      error={errors.address}
                      focusedField={focusedField}
                      onChange={handleChange}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="relative">
              <div className="absolute -top-3 left-4 bg-white px-4 rounded-full">
                <h2 className="flex items-center gap-2 text-lg font-bold text-blue-700">
                  <School className="w-5 h-5 text-blue-600" />
                  Educational Details
                </h2>
              </div>
              <div className="border-2 border-blue-100 rounded-2xl p-6 pt-8 bg-white/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField
                    label="School / College"
                    name="college"
                    placeholder="e.g. Last School/College Name"
                    required
                    icon={School}
                    value={formData.college}
                    error={errors.college}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Course / Degree"
                    name="course"
                    placeholder="e.g. I.T.I, Diploma, Polytechnic, B.Tech"
                    required
                    icon={GraduationCap}
                    value={formData.course}
                    error={errors.course}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Year of Passout"
                    name="year"
                    type="select"
                    required
                    icon={CalendarCheck}
                    options={[
                      { value: "2009-2013", label: "2009 - 2013" },
                      { value: "2014-2018", label: "2014 - 2018" },
                      { value: "2019-2023", label: "2019 - 2023" },
                      { value: "2024-2028", label: "2024 - 2028" },
                    ]}
                    value={formData.year}
                    error={errors.year}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="CGPA / Percentage"
                    name="cgpa"
                    placeholder="e.g. 8.5"
                    step="0.01"
                    min="0"
                    max="10"
                    icon={Percent}
                    value={formData.cgpa}
                    error={errors.cgpa}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
              </div>
            </section>

            <section className="relative">
              <div className="absolute -top-3 left-4 bg-white px-4 rounded-full">
                <h2 className="flex items-center gap-2 text-lg font-bold text-blue-700">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  Course Offered
                </h2>
              </div>
              <div className="border-2 border-blue-100 rounded-2xl p-6 pt-8 bg-white/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField
                    label="Course in which admission is sought"
                    name="educationCourse"
                    type="select"
                    required
                    icon={Briefcase}
                    options={[
                      { value: 'Hydraulic Technician', label: 'Hydraulic Technician' },
                    ]}
                    value={formData.educationCourse}
                    error={errors.educationCourse}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Duration"
                    name="duration"
                    type="select"
                    required
                    icon={Clock}
                    options={[
                      { value: '12', label: '12 Months' }
                    ]}
                    value={formData.duration}
                    error={errors.duration}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Skills"
                    name="skills"
                    type="text"
                    placeholder="List your relevant skills..."
                    required
                    icon={Pencil}
                    value={formData.skills}
                    error={errors.skills}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <div className="md:col-span-2">
                    <FormField
                      label="Why you want to do this Course?"
                      name="why"
                      type="textarea"
                      placeholder="Describe your future prospects and reasons for choosing this course..."
                      icon={Pencil}
                      value={formData.why}
                      error={errors.why}
                      focusedField={focusedField}
                      onChange={handleChange}
                      onFocus={handleFocus}
                      onBlur={handleBlur}
                    />
                  </div>
                </div>
              </div>
            </section>

            <section className="relative">
              <div className="absolute -top-3 left-4 bg-white px-4 rounded-full">
                <h2 className="flex items-center gap-2 text-lg font-bold text-blue-700">
                  <FileUp className="w-5 h-5 text-blue-600" />
                  Documents
                </h2>
              </div>
              <div className="border-2 border-blue-100 rounded-2xl p-6 pt-8 bg-white/50">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <FormField
                    label="Highest Education Marksheet"
                    name="marksheet"
                    type="file"
                    required
                    icon={FileText}
                    accept=".pdf,.doc,.docx"
                    value={formData.marksheet}
                    error={errors.marksheet}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  <FormField
                    label="Passport-size Photo"
                    name="photo"
                    type="file"
                    required
                    icon={Camera}
                    accept=".jpg,.jpeg,.png"
                    value={formData.photo}
                    error={errors.photo}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                </div>
                <div className="text-xs text-gray-600 mt-4 space-y-1 bg-blue-50 p-3 rounded-xl border border-blue-100">
                  <p className="flex items-center gap-2">📄 Marksheet: PDF, DOC, DOCX (Max 5MB)</p>
                  <p className="flex items-center gap-2">📷 Photo: JPG or PNG (Max 2MB)</p>
                </div>
              </div>
            </section>

            <section className="relative">
              <div className="border-2 border-blue-100 rounded-2xl p-6 bg-gradient-to-br from-blue-50 to-indigo-50">
                <div className="space-y-6">
                  <FormField
                    label="I confirm that all the information provided is accurate and I agree to the terms & conditions"
                    name="terms"
                    type="checkbox"
                    required
                    icon={CheckCircle}
                    value={formData.terms}
                    error={errors.terms}
                    focusedField={focusedField}
                    onChange={handleChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                  />
                  {errors.terms && (
                    <p className="text-red-500 text-xs -mt-3 flex items-center gap-1">
                      <span className="inline-block w-1 h-1 bg-red-500 rounded-full"></span>
                      {errors.terms}
                    </p>
                  )}
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`w-full py-4 px-6 rounded-2xl text-white font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 relative overflow-hidden group
                      ${isSubmitting 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-700 hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98]'
                      }`}
                  >
                    {isSubmitting ? (
                      <>
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Submitting...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        Register Now
                        <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </section>
          </form>
        </div>
      </div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
        .delay-100 {
          animation-delay: 100ms;
        }
        .delay-200 {
          animation-delay: 200ms;
        }
      `}</style>
    </div>
  );
};

export default InternshipRegistrationForm;