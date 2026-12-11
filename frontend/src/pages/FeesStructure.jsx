import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";
import { SCHOOL_CONFIG } from "../config";
import { Tilt3DCard } from "../components/ThreeDArt";
import Footer from "../components/Footer";

export default function FeesStructure({ settings }) {
  const [fees, setFees] = useState([]);
  const [selectedClass, setSelectedClass] = useState("All");
  const [loading, setLoading] = useState(true);

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;

  useEffect(() => {
    const loadFees = async () => {
      try {
        const res = await api.get("/fees");
        setFees(Array.isArray(res.data) ? res.data : []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadFees();
  }, []);

  const classOptions = ["All", ...new Set(fees.map((f) => f.className))];
  const filteredFees =
    selectedClass === "All" ? fees : fees.filter((f) => f.className === selectedClass);

  return (
    <div className="flex flex-col min-h-[calc(100vh-110px)]">
      {/* Page Hero */}
      <div className="bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 text-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-3">
            Session 2026–27 • Class-Wise Fee Cards
          </span>
          <h1 className="font-display font-black text-3xl sm:text-4xl lg:text-5xl mb-3">
            {schoolName} — Fees Structure
          </h1>
          <p className="text-slate-300 text-sm sm:text-base">
            Nursery se Class 12 tak har class ki Admission Fee, Monthly Fee, Annual Fee aur
            Transport Fee ki poori jankari niche cards mein dekhein.
          </p>
        </div>
      </div>

      {/* Cards Section */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {classOptions.map((cls) => (
            <button
              key={cls}
              type="button"
              onClick={() => setSelectedClass(cls)}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                selectedClass === cls
                  ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                  : "bg-white border border-slate-200 text-slate-600 hover:border-blue-400 hover:text-blue-700"
              }`}
            >
              {cls === "All" ? "All Classes (Nursery - 12)" : cls}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="text-center py-12 text-slate-500 font-medium">Loading fee cards...</div>
        ) : filteredFees.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center text-slate-500">
            Abhi koi fee card add nahi kiya gaya hai.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFees.map((f) => (
              <Tilt3DCard
                key={f._id}
                maxTilt={7}
                className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-blue-600 p-6 shadow-md hover:shadow-xl transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3.5 py-1 rounded-xl bg-blue-600 text-white text-xs font-extrabold">
                      {f.className}
                    </span>
                    <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                      {f.feeTitle || "Academic Wing"}
                    </span>
                  </div>

                  <div className="font-display font-black text-3xl text-navy-900 my-3">
                    ₹{Number(f.monthlyFee || 0).toLocaleString("en-IN")}
                    <span className="text-sm font-medium text-slate-400"> / Month</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2.5 mt-4">
                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                      <span className="block text-[11px] font-bold text-slate-500">🎟️ Admission Fee</span>
                      <strong className="block text-base font-extrabold text-navy-900 mt-0.5">
                        ₹{Number(f.admissionFee || 0).toLocaleString("en-IN")}
                      </strong>
                      <small className="text-[10px] text-slate-400">One-Time</small>
                    </div>

                    <div className="rounded-xl bg-blue-50 border border-blue-200 p-3">
                      <span className="block text-[11px] font-bold text-blue-700">📅 Monthly Fee</span>
                      <strong className="block text-base font-extrabold text-navy-900 mt-0.5">
                        ₹{Number(f.monthlyFee || 0).toLocaleString("en-IN")}
                      </strong>
                      <small className="text-[10px] text-blue-600">Per Month</small>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                      <span className="block text-[11px] font-bold text-slate-500">🏛️ Annual Fee</span>
                      <strong className="block text-base font-extrabold text-navy-900 mt-0.5">
                        ₹{Number(f.annualFee || 0).toLocaleString("en-IN")}
                      </strong>
                      <small className="text-[10px] text-slate-400">Per Year</small>
                    </div>

                    <div className="rounded-xl bg-slate-50 border border-slate-200 p-3">
                      <span className="block text-[11px] font-bold text-slate-500">🚌 Transport Fee</span>
                      <strong className="block text-base font-extrabold text-navy-900 mt-0.5">
                        ₹{Number(f.transportFee || 0).toLocaleString("en-IN")}
                      </strong>
                      <small className="text-[10px] text-slate-400">Per Month (Opt.)</small>
                    </div>
                  </div>

                  {f.description && (
                    <p className="text-xs text-slate-500 mt-4 leading-relaxed">{f.description}</p>
                  )}
                </div>

                <Link
                  to="/admission"
                  className="mt-5 block w-full py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm text-center shadow-md transition-all"
                >
                  Apply Admission for {f.className}
                </Link>
              </Tilt3DCard>
            ))}
          </div>
        )}
      </div>

      <Footer settings={settings} />
    </div>
  );
}
