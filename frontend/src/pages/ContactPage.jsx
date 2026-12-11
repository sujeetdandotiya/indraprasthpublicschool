import React, { useState } from "react";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";
import Footer from "../components/Footer";

export default function ContactPage({ settings }) {
  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;
  const email = settings?.email || SCHOOL_CONFIG.EMAIL;

  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    email: "",
    subject: "",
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
      const res = await api.post("/enquiries", { type: "contact", ...form });
      setSubmittedMsg(res.data.message);
      setForm({ fullName: "", phone: "", email: "", subject: "", message: "" });
    } catch (err) {
      setError(err.response?.data?.message || "Message send karne mein error aaya.");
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
            Get In Touch
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-3">
            Contact {schoolName}
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Admission, transport, fees ya kisi bhi academic enquiry ke liye humein message bhejein.
          </p>
        </div>
      </div>

      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 rounded-3xl bg-white border border-slate-200 p-7 shadow-sm space-y-3.5">
          <h3 className="font-display font-bold text-xl text-navy-900 mb-2">
            School Contact Information
          </h3>
          {[
            { icon: "📍", title: "Campus Address", val: address },
            { icon: "📞", title: "Phone / Helpline", val: phone },
            { icon: "✉️", title: "Official Email", val: email },
            { icon: "🕒", title: "Office Hours", val: "Monday – Saturday: 8:30 AM – 3:00 PM" },
          ].map((c) => (
            <div key={c.title} className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
              <strong className="block text-sm text-navy-900">
                {c.icon} {c.title}
              </strong>
              <p className="text-sm text-slate-600 mt-0.5">{c.val}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-7 rounded-3xl bg-white border border-slate-200 p-7 shadow-sm">
          <h3 className="font-display font-bold text-2xl text-navy-900 mb-5">
            Send Us a Message (Contact Form)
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
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Your Full Name *</span>
                <input
                  className={inputCls}
                  placeholder="Enter your name"
                  value={form.fullName}
                  onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                  required
                />
              </label>
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Mobile Number *</span>
                <input
                  type="tel"
                  className={inputCls}
                  placeholder="Enter mobile number"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  required
                />
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Email Address</span>
                <input
                  type="email"
                  className={inputCls}
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </label>
              <label className="block">
                <span className="block text-xs font-bold text-navy-900 mb-1.5">Subject</span>
                <input
                  className={inputCls}
                  placeholder="e.g. Admission / Bus Route / General"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                />
              </label>
            </div>

            <label className="block">
              <span className="block text-xs font-bold text-navy-900 mb-1.5">Message *</span>
              <textarea
                rows="4"
                className={inputCls}
                placeholder="Write your message here..."
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                required
              />
            </label>

            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-7 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white font-bold text-sm shadow-lg transition-all"
            >
              {submitting ? "Sending..." : "Send Contact Message"}
            </button>
          </form>
        </div>
      </div>

      <Footer settings={settings} />
    </div>
  );
}
