import React, { useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";
import Footer from "../components/Footer";

const CLASSES = [
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4",
  "Class 5", "Class 6", "Class 7", "Class 8",
  "Class 9", "Class 10", "Class 11", "Class 12",
];

export default function AdmissionPage({ settings }) {
  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;

  const [form, setForm] = useState({
    fullName: "",
    parentName: "",
    className: "Class 1",
    phone: "",
    email: "",
    previousSchool: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSubmittedMsg("");
    try {
      const res = await api.post("/enquiries", { type: "admission", ...form });
      setSubmittedMsg(res.data.message);
      setForm({
        fullName: "",
        parentName: "",
        className: "Class 1",
        phone: "",
        email: "",
        previousSchool: "",
        message: "",
      });
    } catch (err) {
      setError(err.response?.data?.message || "Form submit karne mein error aaya.");
    } finally {
      setSubmitting(false);
    }
  };

  const inputCls =
    "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all";

  return (
    <div className="flex flex-col min-h-[calc(100vh-110px)]">
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-3">
            Session 2026–27 • Online Registration
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-3">
            {schoolName} — Admission Form
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Nursery se Class 12 tak admission ke liye niche diya gaya online form bharein.
          </p>
        </div>
      </div>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-7 shadow-sm">
          <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
            Admission Guidelines & Documents
          </h3>
          <ul className="space-y-3 mb-6">
            {[
              "Student Birth Certificate (Photocopy)",
              "Previous Class Marksheet / Transfer Certificate (TC)",
              "Aadhaar Card of Student & Parents",
              "2 Recent Passport Size Photographs",
            ].map((doc) => (
              <li key={doc} className="flex items-start gap-2.5 text-sm text-slate-700 font-medium">
                <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">
                  ✓
                </span>
                <span>{doc}</span>
              </li>
            ))}
          </ul>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5 text-sm">
            <strong className="block text-navy-900 mb-1">Campus Admission Desk</strong>
            <p className="text-slate-600">📍 {address}</p>
            <p className="text-slate-600">📞 {phone}</p>
            <p className="text-slate-600">🕒 Mon – Sat: 9:00 AM to 2:00 PM</p>
          </div>

          <Link
            to="/fees-structure"
            className="mt-5 inline-block px-5 py-2.5 rounded-xl border-2 border-blue-600 text-blue-700 hover:bg-blue-50 font-bold text-sm transition-colors"
          >
            Check Class-Wise Fees Structure →
          </Link>
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-7 shadow-sm">
          <h3 className="font-display font-bold text-2xl text-navy-900 mb-5">
            Online Student Admission Application
          </h3>

          {submittedMsg && (
            <div className="mb-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 text-sm font-semibold">
              ✅ {submittedMsg}
            </div>
          )}
          {error && (
            <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 px-4 py-3 text-sm font-semibold">
              ⚠️ {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Student Full Name *</span>
                <input
                  className={inputCls}
                  placeholder="Enter student name"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  required
                />
              </label>
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Father's / Mother's Name *</span>
                <input
                  className={inputCls}
                  placeholder="Enter parent name"
                  value={form.parentName}
                  onChange={(e) => setForm({ ...form, parentName: e.target.value })}
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Applying For Class *</span>
                <select
                  className={inputCls}
                  value={form.className}
                  onChange={(e) => setForm({ ...form, className: e.target.value })}
                >
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </label>
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Parent Mobile Number *</span>
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="e.g. 98260XXXXX"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Email Address (Optional)</span>
                <input
                  type="email"
                  className={inputCls}
                  placeholder="parent@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Previous School Name (Optional)</span>
                <input
                  className={inputCls}
                  placeholder="Previous school name"
                  value={form.previousSchool}
                  onChange={(e) => setForm({ ...form, previousSchool: e.target.value })}
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-xs font-bold text-navy-900 mb-1.5">
                Residential Address / Additional Query
              </span>
              <textarea
                rows="3"
                className={inputCls}
                placeholder="Village / Colony / City & any question..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white font-bold text-sm shadow-lg transition-all"
            >
              {submitting ? "Submitting Application..." : "Submit Admission Form"}
            </button>
          </form>
        </div>
      </div>

      <Footer settings={settings} />
    </div>
  );
}
