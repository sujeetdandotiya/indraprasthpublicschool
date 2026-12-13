import React from "react";
import { Link } from "react-router-dom";
import { SCHOOL_CONFIG } from "../config";
import { getImageUrl } from "../api";

export default function Footer({ settings }) {
  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const tagline = settings?.tagline || SCHOOL_CONFIG.TAGLINE;
  const affiliation = settings?.affiliation || SCHOOL_CONFIG.AFFILIATION;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;
  const email = settings?.email || SCHOOL_CONFIG.EMAIL;
  const logoUrl = settings?.logoUrl;

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* School Information */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            {logoUrl ? (
              <img
                src={getImageUrl(logoUrl)}
                alt={schoolName}
                className="w-12 h-12 rounded-xl object-cover border-2 border-amber-400 bg-white"
              />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-navy-950 font-display font-black text-lg flex items-center justify-center shadow-lg">
                IPS
              </div>
            )}

            <h3 className="font-display font-bold text-xl text-white">
              {schoolName}
            </h3>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed mb-3">
            {tagline}
          </p>

          <p className="text-xs font-semibold text-blue-300">{affiliation}</p>
        </div>

        {/* Campus Contact */}
        <div>
          <h4 className="font-display font-bold text-white text-base mb-4 uppercase tracking-wider">
            Campus Contact
          </h4>

          <ul className="space-y-2.5 text-sm">
            <li className="flex items-start gap-2.5">
              <span>📍</span>
              <span>{address}</span>
            </li>

            <li className="flex items-center gap-2.5">
              <span>📞</span>
              <a
                href={`tel:${phone}`}
                className="hover:text-amber-300 transition-colors"
              >
                {phone}
              </a>
            </li>

            <li className="flex items-center gap-2.5">
              <span>✉️</span>
              <a
                href={`mailto:${email}`}
                className="hover:text-amber-300 transition-colors"
              >
                {email}
              </a>
            </li>

            <li className="flex items-center gap-2.5 text-slate-400 text-xs pt-1">
              <span>🕒</span>
              <span>Mon – Sat: 8:30 AM to 3:00 PM</span>
            </li>
          </ul>
        </div>

        {/* Quick Navigation */}
        <div>
          <h4 className="font-display font-bold text-white text-base mb-4 uppercase tracking-wider">
            Quick Navigation
          </h4>

          <ul className="grid grid-cols-2 gap-2 text-sm">
            <li>
              <Link to="/" className="hover:text-amber-300 transition-colors">
                → Home
              </Link>
            </li>

            <li>
              <Link
                to="/fees-structure"
                className="hover:text-amber-300 transition-colors"
              >
                → Fees Cards
              </Link>
            </li>

            <li>
              <Link
                to="/admission"
                className="hover:text-amber-300 transition-colors"
              >
                → Admission Form
              </Link>
            </li>

            <li>
              <Link
                to="/contact"
                className="hover:text-amber-300 transition-colors"
              >
                → Contact Form
              </Link>
            </li>

            <li>
              <Link
                to="/#teachers"
                className="hover:text-amber-300 transition-colors"
              >
                → Our Teachers
              </Link>
            </li>

            <li>
              <Link
                to="/#homework"
                className="hover:text-amber-300 transition-colors"
              >
                → Daily Homework
              </Link>
            </li>

            <li>
              <Link
                to="/#gallery"
                className="hover:text-amber-300 transition-colors"
              >
                → Photo Gallery
              </Link>
            </li>

            <li>
              <Link
                to="/#notices"
                className="hover:text-amber-300 transition-colors"
              >
                → Notice Board
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright & Developer Credit */}
      <div className="border-t border-white/10 py-5 px-4 text-center text-xs text-slate-400">
        <p>
          © {new Date().getFullYear()}{" "}
          <strong className="text-slate-200">{schoolName}</strong> • {address}.
          All Rights Reserved.
        </p>

        <p className="mt-2">
          Website Developed by{" "}
          <a
            href="https://sdsoftech.netlify.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-amber-400 font-bold hover:text-amber-300 transition-colors duration-300"
          >
            SD SOFTECH
          </a>
        </p>
      </div>
    </footer>
  );
}
