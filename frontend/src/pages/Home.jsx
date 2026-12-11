import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api, { getImageUrl } from "../api";
import { SCHOOL_CONFIG } from "../config";
import NotificationPopup from "../components/NotificationPopup";
import Footer from "../components/Footer";
import {
  Tilt3DCard,
  ThreeDSchoolBus,
  ThreeDCampusVisual,
  ThreeDBookIcon,
  ThreeDScienceIcon,
  ThreeDTrophyIcon,
  ThreeDShieldIcon,
} from "../components/ThreeDArt";

const ALL_CLASSES = [
  "All",
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4",
  "Class 5", "Class 6", "Class 7", "Class 8",
  "Class 9", "Class 10", "Class 11", "Class 12",
];

const DEFAULT_SLIDES = [
  {
    title: "Welcome to Indraprasth Public School",
    subtitle:
      "Quality Education, Modern Smart Classrooms & Holistic Development from Nursery to Class 12.",
    badge: "Admissions Open 2026–27",
    imageUrl:
      "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=85",
  },
];

export default function Home({ settings }) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [teachers, setTeachers] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [galleryCat, setGalleryCat] = useState("All");
  const [lightboxImg, setLightboxImg] = useState(null);

  const [homework, setHomework] = useState([]);
  const [selectedClass, setSelectedClass] = useState("All");
  const [selectedDate, setSelectedDate] = useState("");

  const [notices, setNotices] = useState([]);
  const [popupNotice, setPopupNotice] = useState(null);

  const schoolName = settings?.schoolName || SCHOOL_CONFIG.NAME;
  const tagline = settings?.tagline || SCHOOL_CONFIG.TAGLINE;
  const affiliation = settings?.affiliation || SCHOOL_CONFIG.AFFILIATION;
  const address = settings?.address || SCHOOL_CONFIG.ADDRESS;
  const phone = settings?.phone || SCHOOL_CONFIG.PHONE;
  const email = settings?.email || SCHOOL_CONFIG.EMAIL;
  const principalName = settings?.principalName || SCHOOL_CONFIG.PRINCIPAL_NAME;

  const slides =
    Array.isArray(settings?.heroSlides) && settings.heroSlides.length > 0
      ? settings.heroSlides
      : DEFAULT_SLIDES;

  useEffect(() => {
    setSlideIdx(0);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [slides.length]);

  useEffect(() => {
    const fetchAll = async () => {
      try {
        const [tRes, gRes, hRes, nRes] = await Promise.all([
          api.get("/teachers"),
          api.get("/gallery"),
          api.get("/homework"),
          api.get("/notifications"),
        ]);
        const teacherList = Array.isArray(tRes.data) ? tRes.data : [];
        const galleryList = Array.isArray(gRes.data) ? gRes.data : [];
        const homeworkList = Array.isArray(hRes.data) ? hRes.data : [];
        const noticeList = Array.isArray(nRes.data) ? nRes.data : [];

        setTeachers(teacherList);
        setGallery(galleryList);
        setHomework(homeworkList);
        setNotices(noticeList);

        const activePopup = noticeList.find((n) => n?.isPopup);
        if (activePopup) setPopupNotice(activePopup);
      } catch (err) {
        console.error("Error loading homepage data:", err);
      }
    };
    fetchAll();
  }, []);

  const filteredHomework = homework.filter((h) => {
    const classOk = selectedClass === "All" || h.className === selectedClass;
    const dateOk = !selectedDate || h.date === selectedDate;
    return classOk && dateOk;
  });

  const galleryCategories = [
    "All",
    ...new Set(gallery.map((g) => g.category || "Campus")),
  ];
  const filteredGallery =
    galleryCat === "All"
      ? gallery
      : gallery.filter((g) => (g.category || "Campus") === galleryCat);

  const currentSlide = slides[slideIdx] || slides[0];
  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(
    now.getDate()
  ).padStart(2, "0")}`;

  return (
    <main>
      {/* Dynamic Notification Popup */}
      <NotificationPopup notice={popupNotice} onClose={() => setPopupNotice(null)} />

      {/* Gallery Lightbox Modal */}
      {lightboxImg && (
        <div
          className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-navy-950/85 backdrop-blur-md"
          onClick={() => setLightboxImg(null)}
        >
          <div
            className="relative max-w-4xl w-full rounded-3xl overflow-hidden bg-navy-900 border border-white/15 shadow-2xl animate-popup-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-rose-600 text-white text-2xl flex items-center justify-center transition-colors z-10"
              aria-label="Close preview"
            >
              ×
            </button>
            <img
              src={getImageUrl(lightboxImg.imageUrl)}
              alt={lightboxImg.title}
              className="w-full max-h-[75vh] object-contain bg-black"
            />
            <div className="px-6 py-4 flex items-center justify-between text-white">
              <strong className="font-display text-lg">{lightboxImg.title}</strong>
              <span className="px-3 py-1 rounded-full bg-blue-600/30 border border-blue-400/40 text-blue-200 text-xs font-bold">
                {lightboxImg.category}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* SECTION 1: HERO BANNER + 3D CAMPUS VISUAL */}
      <section
        className="relative min-h-[600px] bg-cover bg-center transition-all duration-700"
        style={{ backgroundImage: `url(${getImageUrl(currentSlide.imageUrl)})` }}
      >
        <div className="min-h-[600px] w-full bg-gradient-to-br from-navy-950/95 via-navy-900/85 to-blue-900/65 flex items-center py-14 lg:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 text-white">
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-400/20 border border-amber-400/50 text-amber-300 text-xs font-extrabold uppercase tracking-wider mb-5">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                {currentSlide.badge || "Admissions Open 2026–27"}
              </span>

              <h1 className="font-display font-black text-4xl sm:text-5xl lg:text-[54px] leading-[1.1] tracking-tight mb-5">
                {currentSlide.title || `Welcome to ${schoolName}`}
              </h1>

              <p className="text-slate-200 text-base sm:text-lg leading-relaxed max-w-xl mb-8">
                {currentSlide.subtitle || tagline}
              </p>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/admission"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 text-navy-950 font-extrabold text-sm shadow-lg shadow-amber-500/30 hover:-translate-y-0.5 transition-all"
                >
                  📝 Online Admission Form
                </Link>
                <Link
                  to="/fees-structure"
                  className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-bold text-sm transition-all"
                >
                  💰 Fees Structure Cards
                </Link>
                <a
                  href="#homework"
                  className="px-6 py-3.5 rounded-xl bg-white text-navy-900 hover:bg-blue-50 font-bold text-sm shadow-md transition-all"
                >
                  📚 Daily Homework
                </a>
              </div>

              {slides.length > 1 && (
                <div className="flex items-center gap-2 mt-8">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setSlideIdx(i)}
                      aria-label={`Slide ${i + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-300 ${
                        i === slideIdx ? "w-8 bg-amber-400" : "w-2.5 bg-white/40 hover:bg-white/70"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-6">
              <ThreeDCampusVisual teacherCount={teachers.length} schoolName={schoolName} />
            </div>
          </div>
        </div>
      </section>

      {/* LIVE ANNOUNCEMENT TICKER */}
      {notices.length > 0 && (
        <div className="bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 text-white border-y border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex items-center gap-4 overflow-hidden">
            <span className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-amber-400 text-navy-950 text-xs font-extrabold uppercase tracking-wide">
              📢 Updates
            </span>
            <div className="flex items-center gap-10 overflow-x-auto no-scrollbar whitespace-nowrap text-sm">
              {notices.map((n) => (
                <span key={n._id} className="text-blue-100">
                  <strong className="text-amber-300">{n.title}:</strong> {n.message}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* SECTION 2: ABOUT OUR SCHOOL */}
      <section id="about" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              About {schoolName}
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 leading-tight mb-4">
              Nurturing Excellence, Character & Modern Innovation
            </h2>
            <p className="text-slate-600 text-base leading-relaxed mb-6">
              Located at <strong className="text-navy-900">{address}</strong>, {schoolName} provides
              a disciplined, supportive, and technology-rich learning environment from Nursery to
              Class 12.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "100% CBSE Board Results with dedicated doubt-clearing mentorship",
                "Smart interactive classrooms, modern science & computer labs",
                "Daily digital homework portal & GPS-tracked transport fleet",
              ].map((point) => (
                <li key={point} className="flex items-start gap-3 text-slate-700 font-medium text-sm sm:text-base">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold shrink-0">
                    ✓
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/admission"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md transition-all"
              >
                Apply for Admission
              </Link>
              <Link
                to="/contact"
                className="px-6 py-3 rounded-xl border-2 border-blue-600 text-blue-700 hover:bg-blue-50 font-bold text-sm transition-all"
              >
                Contact School Office
              </Link>
            </div>
          </div>

          <Tilt3DCard>
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-navy-900/15 border border-slate-200">
              <img
                src="https://images.unsplash.com/photo-1562774053-701939374585?w=900&q=85"
                alt={schoolName}
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute bottom-4 inset-x-4 rounded-2xl bg-navy-950/85 backdrop-blur-md border border-white/15 px-4 py-3 text-white text-sm font-semibold">
                🏫 {affiliation}
              </div>
            </div>
          </Tilt3DCard>
        </div>
      </section>

      {/* SECTION 3: PRINCIPAL MESSAGE & VISION / MISSION */}
      <section id="administration" className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Tilt3DCard>
            <div className="rounded-3xl overflow-hidden shadow-xl border border-slate-200 bg-white">
              <img
                src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=700&q=85"
                alt={principalName}
                className="w-full h-96 object-cover object-top"
              />
            </div>
          </Tilt3DCard>

          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              Principal's Desk
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mb-4">
              Message from the Principal
            </h2>
            <blockquote className="border-l-4 border-amber-400 pl-5 py-1 my-5 text-slate-700 italic text-lg leading-relaxed bg-amber-50/50 rounded-r-xl">
              "Education is not merely the filling of a vessel, but the kindling of a flame. At{" "}
              {schoolName}, we empower every child with strong moral roots and modern skills."
            </blockquote>
            <p className="font-bold text-navy-900 mb-6">
              — {principalName}, Principal ({schoolName})
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <h4 className="font-display font-bold text-navy-900 text-lg mb-1.5">🎯 Our Vision</h4>
                <p className="text-slate-600 text-sm">
                  To build confident, ethical, and future-ready learners who lead with wisdom.
                </p>
              </div>
              <div className="p-5 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <h4 className="font-display font-bold text-navy-900 text-lg mb-1.5">🚀 Our Mission</h4>
                <p className="text-slate-600 text-sm">
                  Interactive teaching, caring faculty, and equal focus on academics & sports.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 4: ACHIEVEMENTS & MILESTONES */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-400 mb-2">
              Pride & Excellence
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl">
              School Achievements & Highlights
            </h2>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { icon: <ThreeDTrophyIcon />, val: "1,800+", label: "Happy Students" },
              { icon: <ThreeDBookIcon />, val: `${teachers.length || 35}+`, label: "Qualified Teachers" },
              { icon: <ThreeDScienceIcon />, val: "100%", label: "Board Pass Result" },
              { icon: <ThreeDShieldIcon />, val: "100%", label: "CCTV & GPS Safety" },
            ].map((item) => (
              <Tilt3DCard
                key={item.label}
                className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 p-6 text-center hover:border-amber-400/50 transition-colors"
              >
                {item.icon}
                <h3 className="font-display font-black text-3xl sm:text-4xl text-amber-400 mt-3">
                  {item.val}
                </h3>
                <p className="text-sm font-semibold text-blue-100 mt-1">{item.label}</p>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: COMPACT 3D TEACHER CARDS (NO EMAIL OR MOBILE SHOWN) */}
      <section id="teachers" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              Expert Faculty
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mb-2">
              Our Qualified Teachers
            </h2>
            <p className="text-slate-500 text-base">
              Dedicated mentors inspiring students with deep subject knowledge and experience.
            </p>
          </div>

          {teachers.length === 0 ? (
            <p className="text-center text-slate-500 py-8">Abhi koi teacher add nahi kiya gaya hai.</p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {teachers.map((t) => (
                <Tilt3DCard
                  key={t._id}
                  maxTilt={11}
                  className="relative rounded-3xl bg-gradient-to-b from-white to-slate-50 border border-blue-100 shadow-lg shadow-blue-950/5 overflow-hidden text-center pb-5 pt-5 px-4 group"
                >
                  {/* Top Navy Decorative Banner */}
                  <div className="absolute top-0 inset-x-0 h-16 bg-gradient-to-r from-navy-900 to-blue-700" />
                  <div
                    className="absolute top-2.5 right-3 w-7 h-7 rounded-lg bg-white/15 backdrop-blur-sm flex items-center justify-center text-sm"
                    aria-hidden="true"
                  >
                    🎓
                  </div>

                  {/* 3D Rotated Avatar */}
                  <div className="relative z-10 w-24 mx-auto mt-1 mb-4">
                    <div className="w-24 h-24 rounded-2xl p-1 bg-gradient-to-br from-amber-400 via-blue-500 to-navy-900 shadow-xl -rotate-3 group-hover:rotate-0 group-hover:scale-105 transition-transform duration-300">
                      <img
                        src={getImageUrl(t.photo)}
                        alt={t.name}
                        className="w-full h-full rounded-[13px] object-cover bg-white"
                      />
                    </div>
                    <span className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-navy-900 border border-amber-400 text-amber-300 text-[10px] font-extrabold whitespace-nowrap shadow">
                      ⭐ {t.experience || "5+ Yrs"}
                    </span>
                  </div>

                  <h4 className="font-display font-extrabold text-lg text-navy-900 mt-2">
                    {t.name}
                  </h4>
                  <span className="inline-block mt-1 mb-3 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold">
                    {t.subject}
                  </span>

                  <div className="flex items-center justify-center gap-1.5 rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600">
                    <span>📘</span>
                    <span className="truncate">{t.qualification || "B.Ed / Post Graduate"}</span>
                  </div>
                </Tilt3DCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 6: SAFE GPS TRANSPORT & 3D SCHOOL BUS */}
      <section id="transport" className="py-16 lg:py-20 bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-400 mb-2">
              Safe Campus Transport
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl mb-4">
              GPS-Enabled School Bus Fleet
            </h2>
            <p className="text-slate-300 text-base leading-relaxed mb-6">
              Safe, punctual, and comfortable door-to-door transport covering Gohad Chauraha, Bhind
              Road, and nearby areas with trained drivers and female attendants.
            </p>
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <span className="text-2xl">🛰️</span>
                <div>
                  <strong className="block font-display text-white">Live GPS Tracking</strong>
                  <p className="text-sm text-slate-300">
                    Real-time bus route monitoring for complete parent peace of mind.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
                <span className="text-2xl">📹</span>
                <div>
                  <strong className="block font-display text-white">Onboard CCTV & First Aid</strong>
                  <p className="text-sm text-slate-300">
                    Speed-governed buses equipped with cameras and medical kits.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ThreeDSchoolBus schoolName={schoolName} />
          </div>
        </div>
      </section>

      {/* SECTION 7: CAMPUS FACILITIES */}
      <section id="school" className="py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              Infrastructure & Wings
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900">
              Modern Campus Facilities
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: <ThreeDBookIcon />,
                title: "Smart Classrooms & Library",
                desc: "Interactive digital panels and 15,000+ reference books for visual conceptual clarity.",
              },
              {
                icon: <ThreeDScienceIcon />,
                title: "Science & Computer Labs",
                desc: "Hands-on practical labs and 1:1 modern computers with coding & AI fundamentals.",
              },
              {
                icon: <ThreeDTrophyIcon />,
                title: "Sports & Co-Curricular Arena",
                desc: "Cricket, Football, Volleyball, Yoga, Athletics, Music & Annual Cultural Events.",
              },
            ].map((f) => (
              <Tilt3DCard
                key={f.title}
                className="rounded-3xl bg-white border border-slate-200 p-7 text-center shadow-md hover:shadow-xl transition-shadow"
              >
                <div className="mb-4">{f.icon}</div>
                <h3 className="font-display font-bold text-xl text-navy-900 mb-2">{f.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{f.desc}</p>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: DYNAMIC PHOTO GALLERY */}
      <section id="gallery" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              Campus Moments
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900">
              School Photo Gallery
            </h2>
          </div>

          {galleryCategories.length > 1 && (
            <div className="flex flex-wrap justify-center gap-2 mb-8">
              {galleryCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGalleryCat(cat)}
                  className={`px-4 py-2 rounded-full text-xs sm:text-sm font-bold transition-all ${
                    galleryCat === cat
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30"
                      : "bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}

          {filteredGallery.length === 0 ? (
            <p className="text-center text-slate-500 py-8">
              Abhi gallery mein koi photo upload nahi hui hai.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredGallery.map((img) => (
                <button
                  key={img._id}
                  type="button"
                  onClick={() => setLightboxImg(img)}
                  className="group rounded-2xl overflow-hidden bg-white border border-slate-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all text-left"
                >
                  <div className="overflow-hidden h-52 bg-slate-100">
                    <img
                      src={getImageUrl(img.imageUrl)}
                      alt={img.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3.5 flex items-center justify-between gap-2">
                    <strong className="text-sm font-bold text-navy-900 truncate">{img.title}</strong>
                    <span className="shrink-0 px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-bold">
                      {img.category}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 9: DAILY HOMEWORK (DATE-WISE & CLASS-WISE) */}
      <section id="homework" className="py-16 lg:py-20 bg-blue-50/70 border-y border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              Daily Study Portal
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900 mb-2">
              Date-Wise & Class-Wise Homework
            </h2>
            <p className="text-slate-600 text-base">
              Apni Class aur Date select karke aaj ka ya kisi bhi din ka homework dekhein.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 mb-8 flex flex-wrap items-end justify-center gap-4">
            <div className="flex flex-col gap-1.5 min-w-[200px] flex-1 sm:flex-none">
              <label htmlFor="hw-class-select" className="text-xs font-bold uppercase text-navy-900">
                Select Class
              </label>
              <select
                id="hw-class-select"
                value={selectedClass}
                onChange={(e) => setSelectedClass(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                {ALL_CLASSES.map((cls) => (
                  <option key={cls} value={cls}>
                    {cls === "All" ? "All Classes (Nursery - 12)" : cls}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex flex-col gap-1.5 min-w-[190px] flex-1 sm:flex-none">
              <label htmlFor="hw-date-select" className="text-xs font-bold uppercase text-navy-900">
                Select Date
              </label>
              <input
                id="hw-date-select"
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSelectedDate(todayStr)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  selectedDate === todayStr
                    ? "bg-blue-600 text-white shadow-md"
                    : "border border-blue-600 text-blue-700 hover:bg-blue-50"
                }`}
              >
                Today's Homework
              </button>
              {(selectedDate || selectedClass !== "All") && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDate("");
                    setSelectedClass("All");
                  }}
                  className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-bold transition-colors"
                >
                  Show All
                </button>
              )}
            </div>
          </div>

          {filteredHomework.length === 0 ? (
            <div className="rounded-3xl bg-white border border-slate-200 p-10 text-center shadow-sm">
              <p className="text-slate-500 mb-4">
                Selected Class (<strong>{selectedClass}</strong>){" "}
                {selectedDate ? `aur Date (${selectedDate})` : ""} ke liye koi homework nahi mila.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedDate("");
                  setSelectedClass("All");
                }}
                className="px-5 py-2 rounded-xl border border-blue-600 text-blue-700 font-bold text-sm hover:bg-blue-50"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredHomework.map((hw) => (
                <Tilt3DCard
                  key={hw._id}
                  className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-shadow flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                        {hw.className}
                      </span>
                      <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                        📅 {hw.date}
                      </span>
                    </div>
                    <div className="text-xs font-extrabold uppercase tracking-wide text-blue-600 mb-1">
                      {hw.subject}
                    </div>
                    <h3 className="font-display font-bold text-lg text-navy-900 mb-2">{hw.title}</h3>
                    <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-wrap">
                      {hw.description}
                    </p>
                  </div>

                  {hw.teacherName && (
                    <div className="mt-4 pt-3 border-t border-slate-100 text-xs text-slate-500">
                      Assigned by: <strong className="text-navy-900">{hw.teacherName}</strong>
                    </div>
                  )}
                </Tilt3DCard>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 10: NOTICE BOARD */}
      <section id="notices" className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              Announcements
            </span>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-navy-900">
              School Notice Board
            </h2>
          </div>

          {notices.length === 0 ? (
            <p className="text-center text-slate-500">Abhi koi active notice nahi hai.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {notices.map((n) => (
                <div
                  key={n._id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-6 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="px-3 py-1 rounded-full bg-amber-400 text-navy-950 text-[11px] font-extrabold uppercase">
                      Notice
                    </span>
                    <span className="text-xs font-semibold text-slate-400">
                      {new Date(n.createdAt).toLocaleDateString("en-IN", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                  <h3 className="font-display font-bold text-lg text-navy-900 mb-2">{n.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{n.message}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 11: MANDATORY PUBLIC DISCLOSURE */}
      <section id="mandatory-disclosure" className="py-16 bg-slate-50 border-t border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-blue-600 mb-2">
              CBSE Compliance
            </span>
            <h2 className="font-display font-extrabold text-3xl text-navy-900">
              Mandatory Public Disclosure
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "School Name", value: schoolName },
              { label: "UDISE / DISE Code", value: SCHOOL_CONFIG.DISE_CODE },
              { label: "Principal Name", value: principalName },
              { label: "Official Contact", value: `${phone} • ${email}` },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
                <div className="text-xs font-bold uppercase tracking-wider text-blue-600 mb-1">
                  {item.label}
                </div>
                <div className="text-sm font-bold text-navy-900 break-words">{item.value}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 12: ADMISSION CTA */}
      <section className="py-16 lg:py-20 bg-gradient-to-r from-navy-950 via-blue-950 to-navy-900 text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <span className="inline-block text-xs font-extrabold uppercase tracking-widest text-amber-400 mb-2">
            Admissions 2026–27
          </span>
          <h2 className="font-display font-black text-3xl sm:text-4xl mb-4">
            Ready to Join {schoolName}?
          </h2>
          <p className="text-slate-300 text-base sm:text-lg mb-8">
            Admissions are open from Nursery to Class 12. Check transparent class-wise fees cards or
            submit your online admission form in 1 minute.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <Link
              to="/admission"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-500 text-navy-950 font-extrabold text-sm shadow-lg hover:from-amber-300 hover:to-yellow-400 transition-all"
            >
              Fill Admission Form
            </Link>
            <Link
              to="/fees-structure"
              className="px-6 py-3.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/30 text-white font-bold text-sm transition-all"
            >
              View Fees Cards
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3.5 rounded-xl bg-white text-navy-900 hover:bg-blue-50 font-bold text-sm transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer settings={settings} />
    </main>
  );
}
