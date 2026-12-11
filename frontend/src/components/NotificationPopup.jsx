import React from "react";
import { Link } from "react-router-dom";

export default function NotificationPopup({ notice, onClose }) {
  if (!notice) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-950/75 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white shadow-2xl overflow-hidden animate-popup-in border border-slate-200"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="popup-title"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-navy-900 via-blue-900 to-blue-700 px-6 py-4 flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400 text-navy-950 text-xs font-extrabold tracking-wide uppercase">
            <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
            Important Notice • LIVE
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-white/15 hover:bg-rose-500 text-white text-xl flex items-center justify-center transition-colors"
          >
            ×
          </button>
        </div>

        {/* Body */}
        <div className="p-6 max-h-[65vh] overflow-y-auto">
          <h3 id="popup-title" className="font-display font-extrabold text-xl sm:text-2xl text-navy-900 mb-3 leading-snug">
            {notice.title}
          </h3>
          <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed whitespace-pre-wrap">
            {notice.message}
          </p>
          <div className="mt-5 pt-3 border-t border-slate-100 text-xs font-medium text-slate-400">
            Published by School Admin •{" "}
            {notice.createdAt
              ? new Date(notice.createdAt).toLocaleDateString("en-IN", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })
              : "Recently"}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-end gap-2.5">
          <Link
            to="/admission"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border-2 border-blue-600 text-blue-700 hover:bg-blue-50 font-bold text-sm text-center transition-colors"
          >
            Apply Admission
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md transition-all"
          >
            Okay, Got It
          </button>
        </div>
      </div>
    </div>
  );
}
