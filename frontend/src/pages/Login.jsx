import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";

export default function Login({ onLogin, settings }) {
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password, role });
      onLogin(res.data.user);
      navigate(res.data.user.role === "admin" ? "/admin" : "/teacher", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || "Login failed. Credentials check karein.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-112px)] flex items-center justify-center p-4 bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 relative overflow-hidden">
      {/* Ambient Background Blobs */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-72 h-72 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl" />

      <div className="relative z-10 w-full max-w-md rounded-3xl bg-white p-7 sm:p-8 shadow-2xl border border-white/20">
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto mb-3 rounded-2xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-navy-950 font-display font-black text-xl flex items-center justify-center shadow-lg shadow-amber-500/30">
            🔐
          </div>
          <h2 className="font-display font-black text-2xl text-navy-900">{schoolName}</h2>
          <p className="text-xs font-semibold text-slate-500 mt-1">
            Admin & Teacher Portal Authentication
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 mb-5">
          <button
            type="button"
            onClick={() => {
              setRole("admin");
              setError("");
            }}
            className={`py-2.5 rounded-xl text-sm font-bold transition-all ${
              role === "admin"
                ? "bg-navy-900 text-amber-300 shadow-md"
                : "text-slate-600 hover:text-navy-900"
            }`}
          >
            🛡️ Admin Login
          </button>
          <button
            type="button"
            onClick={() => {
              setRole("teacher");
              setError("");
            }}
            className={`py-2.5 rounded-xl text-sm font-bold transition-all ${
              role === "teacher"
                ? "bg-navy-900 text-amber-300 shadow-md"
                : "text-slate-600 hover:text-navy-900"
            }`}
          >
            👨‍🏫 Teacher Login
          </button>
        </div>

        {error && (
          <div className="mb-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 px-4 py-2.5 text-sm font-semibold">
            ⚠️ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
              Email Address
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={role === "admin" ? "Enter your email" : "rahul@school.com"}
              className="w-full px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              required
            />
          </label>

          <label className="block">
            <span className="block text-xs font-bold uppercase tracking-wide text-navy-900 mb-1.5">
              Password
            </span>
            <div className="relative">
              <input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full px-4 py-2.5 pr-16 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPwd((p) => !p)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-blue-600 hover:text-blue-800"
              >
                {showPwd ? "Hide" : "Show"}
              </button>
            </div>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white font-extrabold text-sm shadow-lg shadow-blue-600/30 transition-all"
          >
            {loading
              ? "Authenticating..."
              : `Login as ${role === "admin" ? "Admin" : "Teacher"}`}
          </button>
        </form>

        <div className="mt-5 rounded-xl bg-emerald-50 border border-emerald-200 px-3.5 py-2.5 text-xs text-emerald-800 font-medium">
          🛡️ Unable to log in? Please contact the school administrator for assistance.
        </div>

        <div className="mt-4 text-center">
          <Link to="/" className="text-xs font-bold text-slate-500 hover:text-blue-600 transition-colors">
            ← Back to School Homepage
          </Link>
        </div>
      </div>
    </div>
  );
}
