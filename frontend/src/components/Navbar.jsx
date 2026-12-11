import React, { useState, useRef, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { SCHOOL_CONFIG } from "../config";
import { getImageUrl } from "../api";

export default function Navbar({ user, onLogout, settings, remainingSec }) {
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const dropdownRef = useRef(null);

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const affiliation = settings?.affiliation || SCHOOL_CONFIG.AFFILIATION;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;
  const email = settings?.email || SCHOOL_CONFIG.EMAIL;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const logoUrl = settings?.logoUrl;

  const formatTimer = (sec) => {
    const mins = Math.floor(sec / 60);
    const rem = sec % 60;
    return `${mins}:${rem < 10 ? "0" : ""}${rem}`;
  };

  const closeAll = () => {
    setMenuOpen(false);
    setMoreOpen(false);
  };

  useEffect(() => {
    const handleOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === "Escape") closeAll();
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  useEffect(() => {
    closeAll();
  }, [location.pathname, location.hash]);

  const morePanels = [
    { label: "About & Principal", sub: "School vision, mission & desk", to: "/#about", icon: "🏫" },
    { label: "Our Teachers", sub: "Qualified & caring faculty", to: "/#teachers", icon: "👨‍🏫" },
    { label: "Date-Wise Homework", sub: "Class & date homework portal", to: "/#homework", icon: "📚" },
    { label: "GPS School Transport", sub: "Live-tracked safe bus fleet", to: "/#transport", icon: "🚌" },
    { label: "Photo Gallery", sub: "Campus, labs & sports moments", to: "/#gallery", icon: "🖼️" },
    { label: "Notice Board", sub: "Latest school circulars", to: "/#notices", icon: "📢" },
    { label: "Mandatory Disclosure", sub: "CBSE public compliance info", to: "/#mandatory-disclosure", icon: "📋" },
  ];

  const navLinkClass = (path) =>
    `px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
      location.pathname === path
        ? "bg-white/15 text-amber-300 shadow-inner"
        : "text-slate-200 hover:text-amber-300 hover:bg-white/10"
    }`;

  return (
    <header className="sticky top-0 z-50 w-full shadow-lg shadow-navy-950/20">
      {/* TIER 1: TOP CONTACT & INFO BAR */}
      <div className="bg-gradient-to-r from-navy-950 via-navy-900 to-blue-950 text-slate-200 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-[13px]">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-300">
              <span>🏛️</span> DISE: {SCHOOL_CONFIG.DISE_CODE}
            </span>
            <span className="hidden sm:inline text-white/25">|</span>
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-amber-300 transition-colors"
            >
              <span>📞</span> {phone}
            </a>
            <span className="hidden md:inline text-white/25">|</span>
            <a
              href={`mailto:${email}`}
              className="hidden md:inline-flex items-center gap-1.5 font-medium text-blue-200 hover:text-amber-300 transition-colors"
            >
              <span>✉️</span> {email}
            </a>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-300 text-xs">
              <span>📍</span> {address}
            </span>
            <Link
              to="/admission"
              className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 font-bold text-[11px] tracking-wide hover:bg-amber-400 hover:text-navy-950 transition-all"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
              Admissions Open 2026–27
            </Link>
          </div>
        </div>
      </div>

      {/* TIER 2: MAIN GLASS NAVIGATION BAR */}
      <div className="bg-navy-900/95 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 py-2.5 flex items-center justify-between gap-3">
          {/* Brand Logo + School Name */}
          <Link to="/" onClick={closeAll} className="flex items-center gap-3 group min-w-0">
            {logoUrl ? (
              <img
                src={getImageUrl(logoUrl)}
                alt={schoolName}
                className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl object-cover border-2 border-amber-400 bg-white shadow-md group-hover:scale-105 transition-transform shrink-0"
              />
            ) : (
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 text-navy-950 font-display font-black text-lg flex items-center justify-center shadow-lg shadow-amber-500/30 group-hover:scale-105 transition-transform shrink-0">
                IPS
              </div>
            )}
            <div className="min-w-0">
              <div className="font-display font-extrabold text-base sm:text-lg text-white leading-tight truncate group-hover:text-amber-300 transition-colors">
                {schoolName}
              </div>
              <div className="text-[11px] text-blue-300 font-medium truncate hidden sm:block">
                {affiliation}
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1.5" ref={dropdownRef}>
            <Link to="/" className={navLinkClass("/")}>
              Home
            </Link>
            <Link
              to="/fees-structure"
              className={`px-3.5 py-2 rounded-xl text-sm font-semibold transition-all duration-200 border ${
                location.pathname === "/fees-structure"
                  ? "bg-blue-600 text-white border-blue-400 shadow-md shadow-blue-600/30"
                  : "bg-blue-600/20 text-blue-200 border-blue-400/30 hover:bg-blue-600 hover:text-white"
              }`}
            >
              Fees Structure
            </Link>
            <Link to="/admission" className={navLinkClass("/admission")}>
              Admission Form
            </Link>
            <Link to="/contact" className={navLinkClass("/contact")}>
              Contact Us
            </Link>

            {/* More Panels Dropdown */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMoreOpen((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border transition-all duration-200 ${
                  moreOpen
                    ? "bg-white/20 text-amber-300 border-amber-400/60"
                    : "bg-white/10 text-white border-white/20 hover:bg-white/15 hover:border-amber-400/50"
                }`}
              >
                <span>More Panels</span>
                <svg
                  className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              {moreOpen && (
                <div className="absolute right-0 mt-2.5 w-72 rounded-2xl bg-navy-900/98 backdrop-blur-2xl border border-white/15 p-2 shadow-2xl shadow-black/50 animate-popup-in z-50">
                  <div className="px-3 py-1.5 mb-1 text-[10px] font-extrabold uppercase tracking-wider text-blue-300 border-b border-white/10">
                    Explore School Portals
                  </div>
                  <div className="space-y-0.5">
                    {morePanels.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={closeAll}
                        className="flex items-center gap-3 px-2.5 py-2 rounded-xl text-white hover:bg-blue-600/30 transition-colors"
                      >
                        <span className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center text-base shrink-0">
                          {item.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold leading-tight text-white">{item.label}</div>
                          <div className="text-[11px] text-slate-400 truncate">{item.sub}</div>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Auth Controls */}
            {!user ? (
              <Link
                to="/login"
                className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-navy-950 font-extrabold text-sm shadow-md shadow-amber-500/30 hover:from-amber-300 hover:to-yellow-400 hover:-translate-y-0.5 transition-all"
              >
                <span>🔐</span> Login
              </Link>
            ) : (
              <div className="ml-2 flex items-center gap-2">
                <span
                  title="Auto-logout inactivity timer"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold tabular-nums"
                >
                  🔒 {formatTimer(remainingSec)}
                </span>
                <Link
                  to={user.role === "admin" ? "/admin" : "/teacher"}
                  className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs uppercase tracking-wide shadow-md hover:from-blue-500 hover:to-indigo-500 transition-all"
                >
                  {user.role === "admin" ? "Admin Panel" : "Teacher Panel"}
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    closeAll();
                    onLogout("Aap successfully logout ho gaye hain.");
                  }}
                  className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs uppercase tracking-wide shadow-md transition-all"
                >
                  Logout
                </button>
              </div>
            )}
          </nav>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/10 border border-white/20 text-white text-xl hover:bg-white/20 transition-colors"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        {menuOpen && (
          <div className="lg:hidden border-t border-white/10 bg-navy-950/98 backdrop-blur-xl px-4 py-4 space-y-2 animate-popup-in">
            <div className="grid grid-cols-2 gap-2">
              <Link to="/" onClick={closeAll} className="px-3.5 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm text-center hover:bg-blue-600">
                🏠 Home
              </Link>
              <Link to="/fees-structure" onClick={closeAll} className="px-3.5 py-2.5 rounded-xl bg-blue-600/30 border border-blue-400/30 text-blue-200 font-semibold text-sm text-center hover:bg-blue-600 hover:text-white">
                💰 Fees Cards
              </Link>
              <Link to="/admission" onClick={closeAll} className="px-3.5 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm text-center hover:bg-blue-600">
                📝 Admission
              </Link>
              <Link to="/contact" onClick={closeAll} className="px-3.5 py-2.5 rounded-xl bg-white/10 text-white font-semibold text-sm text-center hover:bg-blue-600">
                📞 Contact Us
              </Link>
            </div>

            <div className="pt-2 border-t border-white/10">
              <div className="text-[11px] font-bold uppercase tracking-wider text-blue-300 mb-2 px-1">
                More School Sections
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {morePanels.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={closeAll}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-200 text-xs font-semibold"
                  >
                    <span>{item.icon}</span>
                    <span className="truncate">{item.label}</span>
                  </Link>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10">
              {!user ? (
                <Link
                  to="/login"
                  onClick={closeAll}
                  className="block w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-navy-950 font-extrabold text-sm shadow-lg"
                >
                  🔐 Admin / Teacher Login
                </Link>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 text-xs font-bold">
                    🔒 {formatTimer(remainingSec)}
                  </span>
                  <Link
                    to={user.role === "admin" ? "/admin" : "/teacher"}
                    onClick={closeAll}
                    className="flex-1 text-center py-2 rounded-xl bg-blue-600 text-white font-bold text-xs uppercase"
                  >
                    {user.role === "admin" ? "Admin Panel" : "Teacher Panel"}
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      closeAll();
                      onLogout("Aap successfully logout ho gaye hain.");
                    }}
                    className="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs uppercase"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
