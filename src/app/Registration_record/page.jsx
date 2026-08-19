"use client";

import React, { useState, useEffect } from "react";
import {
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  X,
  AlertCircle,
  FileText,
  User,
  GraduationCap,
  BookOpen,
} from "lucide-react";

export default function RegistrationRecordAdmin() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState("");

  // Modals state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("view"); // view, create, edit
  const [currentRecord, setCurrentRecord] = useState(null);
  
  const [formData, setFormData] = useState({
    studentName: "", guardianName: "", relationship: "", dob: "", gender: "", email: "", phone: "", uid: "", address: "",
    schoolCollege: "", courseDegree: "", yearOfPassout: "", cgpaPercentage: "",
    courseSought: "", duration: "", skills: "", reason: "", status: "Pending"
  });

  const [files, setFiles] = useState({ marksheet: null, passportPhoto: null });

  const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.resilientts.in/api/";
  const BASE_URL = API_URL.replace("/api", "");

  useEffect(() => {
    // Basic Authentication Check
    const token = localStorage.getItem("authToken");
    if (!token) {
      window.location.href = "/";
      return;
    }
    fetchRecords();
  }, []);

  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/registrations`);
      const data = await res.json();
      if (res.ok) {
        setRecords(data.data || []);
      } else {
        throw new Error(data.message || "Failed to fetch records");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this registration record?")) return;
    try {
      const res = await fetch(`${API_URL}/registration/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok) {
        setRecords(records.filter((r) => r._id !== id));
      } else {
        alert(data.message || "Failed to delete");
      }
    } catch (err) {
      alert("An error occurred during deletion");
    }
  };

  const openModal = (mode, record = null) => {
    setModalMode(mode);
    setError("");
    setFiles({ marksheet: null, passportPhoto: null });
    
    if (mode === "create") {
      setFormData({
        studentName: "", guardianName: "", relationship: "", dob: "", gender: "", email: "", phone: "", uid: "", address: "",
        schoolCollege: "", courseDegree: "", yearOfPassout: "", cgpaPercentage: "",
        courseSought: "", duration: "", skills: "", reason: "", status: "Pending"
      });
      setCurrentRecord(null);
    } else {
      setFormData({ ...record });
      setCurrentRecord(record);
    }
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setCurrentRecord(null);
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    setFiles({ ...files, [e.target.name]: e.target.files[0] });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const payload = new FormData();
    Object.keys(formData).forEach((key) => {
      if (formData[key] !== undefined && formData[key] !== null) {
        payload.append(key, formData[key]);
      }
    });

    if (files.marksheet) payload.append("marksheet", files.marksheet);
    if (files.passportPhoto) payload.append("passportPhoto", files.passportPhoto);

    try {
      const endpoint = modalMode === "create" ? `${API_URL}/registration` : `${API_URL}/registration/${currentRecord._id}`;
      const method = modalMode === "create" ? "POST" : "PUT";

      const res = await fetch(endpoint, {
        method,
        body: payload, // fetch auto-sets multipart/form-data with boundary when passing FormData
      });

      const data = await res.json();
      if (res.ok) {
        fetchRecords();
        closeModal();
      } else {
        throw new Error(data.message || "Failed to save record");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredRecords = records.filter(
    (record) =>
      record.studentName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 pt-[100px]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Registration Records</h1>
            <p className="text-gray-600 mt-1">Manage all student registrations</p>
          </div>
          <button
            onClick={() => openModal("create")}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-xl font-medium transition-all shadow-md hover:shadow-lg"
          >
            <Plus className="w-5 h-5" />
            Add New Record
          </button>
        </div>

        {error && !isModalOpen && (
          <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded-r-lg flex items-center gap-3 shadow-sm">
            <AlertCircle className="w-5 h-5" />
            <p>{error}</p>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200 bg-gray-50/50">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by student name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wider border-b border-gray-200">
                  <th className="p-4 font-semibold">Student Name</th>
                  <th className="p-4 font-semibold">Email</th>
                  <th className="p-4 font-semibold">Course Sought</th>
                  <th className="p-4 font-semibold">Status</th>
                  <th className="p-4 font-semibold text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {loading ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">
                      <div className="flex flex-col items-center justify-center">
                        <div className="w-8 h-8 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mb-2"></div>
                        <p>Loading records...</p>
                      </div>
                    </td>
                  </tr>
                ) : filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="p-8 text-center text-gray-500">
                      No registration records found.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record._id} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4 font-medium text-gray-900">{record.studentName}</td>
                      <td className="p-4 text-gray-600">{record.email}</td>
                      <td className="p-4 text-gray-600">
                        <span className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium">
                          {record.courseSought || "N/A"}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                          record.status === "Approved" ? "bg-green-100 text-green-700" :
                          record.status === "Rejected" ? "bg-red-100 text-red-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>
                          {record.status || "Pending"}
                        </span>
                      </td>
                      <td className="p-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button onClick={() => openModal("view", record)} className="p-2 text-gray-500 hover:bg-gray-100 hover:text-blue-600 rounded-lg transition-all" title="View">
                            <Eye className="w-5 h-5" />
                          </button>
                          <button onClick={() => openModal("edit", record)} className="p-2 text-gray-500 hover:bg-gray-100 hover:text-green-600 rounded-lg transition-all" title="Edit">
                            <Edit2 className="w-5 h-5" />
                          </button>
                          <button onClick={() => handleDelete(record._id)} className="p-2 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all" title="Delete">
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm overflow-y-auto">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl my-8 relative flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-100 shrink-0 sticky top-0 bg-white z-10 rounded-t-2xl">
              <h2 className="text-2xl font-bold text-gray-800">
                {modalMode === "view" ? "View Registration" : modalMode === "create" ? "Add New Registration" : "Edit Registration"}
              </h2>
              <button onClick={closeModal} className="p-2 text-gray-400 hover:bg-gray-100 hover:text-gray-700 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 overflow-y-auto grow">
              {error && (
                <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 text-red-700 rounded flex items-center gap-2">
                  <AlertCircle className="w-5 h-5" />
                  <p>{error}</p>
                </div>
              )}

              {modalMode === "view" ? (
                <div className="space-y-8">
                  <section>
                    <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center gap-2"><User className="w-5 h-5 text-blue-500"/> Personal Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {[
                        { label: "Student Name", value: currentRecord.studentName },
                        { label: "Guardian Name", value: currentRecord.guardianName },
                        { label: "Relationship", value: currentRecord.relationship },
                        { label: "Date of Birth", value: currentRecord.dob },
                        { label: "Gender", value: currentRecord.gender },
                        { label: "Email", value: currentRecord.email },
                        { label: "Phone", value: currentRecord.phone },
                        { label: "Aadhar/UID", value: currentRecord.uid },
                        { label: "Address", value: currentRecord.address },
                      ].map((item, i) => (
                        <div key={i}>
                          <p className="text-sm text-gray-500">{item.label}</p>
                          <p className="font-medium text-gray-900">{item.value || "-"}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                  
                  <section>
                    <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center gap-2"><GraduationCap className="w-5 h-5 text-blue-500"/> Educational Details</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[
                        { label: "School/College", value: currentRecord.schoolCollege },
                        { label: "Course/Degree", value: currentRecord.courseDegree },
                        { label: "Year of Passout", value: currentRecord.yearOfPassout },
                        { label: "CGPA/Percentage", value: currentRecord.cgpaPercentage },
                      ].map((item, i) => (
                        <div key={i}>
                          <p className="text-sm text-gray-500">{item.label}</p>
                          <p className="font-medium text-gray-900">{item.value || "-"}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                  
                  <section>
                    <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center gap-2"><BookOpen className="w-5 h-5 text-blue-500"/> Course Information</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                       {[
                        { label: "Course Sought", value: currentRecord.courseSought },
                        { label: "Duration", value: currentRecord.duration },
                        { label: "Skills", value: currentRecord.skills },
                        { label: "Status", value: currentRecord.status },
                      ].map((item, i) => (
                        <div key={i}>
                          <p className="text-sm text-gray-500">{item.label}</p>
                          <p className="font-medium text-gray-900">{item.value || "-"}</p>
                        </div>
                      ))}
                      <div className="md:col-span-2">
                        <p className="text-sm text-gray-500">Reason for joining</p>
                        <p className="font-medium text-gray-900 bg-gray-50 p-3 rounded-lg mt-1">{currentRecord.reason || "-"}</p>
                      </div>
                    </div>
                  </section>

                  <section>
                    <h3 className="text-lg font-semibold text-gray-900 border-b pb-2 mb-4 flex items-center gap-2"><FileText className="w-5 h-5 text-blue-500"/> Documents</h3>
                    <div className="flex gap-6">
                      {currentRecord.marksheet ? (
                        <a href={`${BASE_URL}/${currentRecord.marksheet}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1"><FileText className="w-4 h-4"/> View Marksheet</a>
                      ) : <span className="text-gray-400">No marksheet</span>}
                      
                      {currentRecord.passportPhoto ? (
                        <a href={`${BASE_URL}/${currentRecord.passportPhoto}`} target="_blank" rel="noreferrer" className="text-blue-600 hover:underline flex items-center gap-1"><FileText className="w-4 h-4"/> View Photo</a>
                      ) : <span className="text-gray-400">No photo</span>}
                    </div>
                  </section>
                </div>
              ) : (
                <form id="recordForm" onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Status */}
                  <div className="bg-gray-50 p-4 rounded-xl border border-gray-200">
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Registration Status</label>
                    <select name="status" value={formData.status} onChange={handleInputChange} className="w-full md:w-1/3 p-2.5 bg-white border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                      <option value="Pending">Pending</option>
                      <option value="Approved">Approved</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>

                  {/* Personal Info */}
                  <h3 className="text-md font-semibold text-gray-800 border-b pb-2">Personal Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Student Name *</label>
                      <input required type="text" name="studentName" value={formData.studentName} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Email</label>
                      <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Phone</label>
                      <input type="text" name="phone" value={formData.phone} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Date of Birth</label>
                      <input type="date" name="dob" value={formData.dob} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Gender</label>
                      <select name="gender" value={formData.gender} onChange={handleInputChange} className="w-full p-2.5 bg-white border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20">
                        <option value="">Select Gender</option>
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Aadhar / UID</label>
                      <input type="text" name="uid" value={formData.uid} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Guardian Name</label>
                      <input type="text" name="guardianName" value={formData.guardianName} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Relationship</label>
                      <input type="text" name="relationship" value={formData.relationship} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm text-gray-700 mb-1">Address</label>
                      <textarea name="address" value={formData.address} onChange={handleInputChange} rows="2" className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"></textarea>
                    </div>
                  </div>

                  {/* Education */}
                  <h3 className="text-md font-semibold text-gray-800 border-b pb-2 pt-4">Educational Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">School / College</label>
                      <input type="text" name="schoolCollege" value={formData.schoolCollege} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Course / Degree</label>
                      <input type="text" name="courseDegree" value={formData.courseDegree} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Year of Passout</label>
                      <input type="text" name="yearOfPassout" value={formData.yearOfPassout} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">CGPA / Percentage</label>
                      <input type="text" name="cgpaPercentage" value={formData.cgpaPercentage} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                  </div>

                  {/* Course */}
                  <h3 className="text-md font-semibold text-gray-800 border-b pb-2 pt-4">Course Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Course Sought</label>
                      <input type="text" name="courseSought" value={formData.courseSought} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Duration</label>
                      <input type="text" name="duration" value={formData.duration} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm text-gray-700 mb-1">Skills</label>
                      <input type="text" name="skills" value={formData.skills} onChange={handleInputChange} className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20" />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-sm text-gray-700 mb-1">Reason for joining</label>
                      <textarea name="reason" value={formData.reason} onChange={handleInputChange} rows="2" className="w-full p-2.5 border border-gray-300 rounded-lg outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"></textarea>
                    </div>
                  </div>

                  {/* Files */}
                  <h3 className="text-md font-semibold text-gray-800 border-b pb-2 pt-4">Documents (Optional)</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Upload Marksheet</label>
                      <input type="file" name="marksheet" onChange={handleFileChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-700 mb-1">Upload Passport Photo</label>
                      <input type="file" name="passportPhoto" onChange={handleFileChange} className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100" />
                    </div>
                  </div>

                </form>
              )}
            </div>

            {/* Footer */}
            <div className="p-6 border-t border-gray-100 bg-gray-50 rounded-b-2xl flex justify-end gap-3 sticky bottom-0 z-10 shrink-0">
              <button onClick={closeModal} className="px-5 py-2.5 text-gray-600 bg-white border border-gray-300 rounded-xl hover:bg-gray-50 font-medium transition-all">
                {modalMode === "view" ? "Close" : "Cancel"}
              </button>
              {modalMode !== "view" && (
                <button type="submit" form="recordForm" disabled={loading} className="px-5 py-2.5 text-white bg-blue-600 rounded-xl hover:bg-blue-700 font-medium shadow-sm transition-all disabled:opacity-50 flex items-center gap-2">
                  {loading ? <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div> : null}
                  {loading ? "Saving..." : "Save Record"}
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
