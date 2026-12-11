import React, { useState, useEffect } from "react";
import api, { getImageUrl } from "../api";

const CLASSES = [
  "Nursery", "LKG", "UKG",
  "Class 1", "Class 2", "Class 3", "Class 4",
  "Class 5", "Class 6", "Class 7", "Class 8",
  "Class 9", "Class 10", "Class 11", "Class 12",
];

const inputCls =
  "w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all";
const fileInputCls =
  "block w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 cursor-pointer border border-dashed border-slate-300 rounded-xl p-1.5 bg-slate-50";
const btnPrimary =
  "px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-60 text-white font-bold text-sm shadow-md transition-all";
const btnOutlineSm =
  "flex-1 py-2 px-3 rounded-xl border border-blue-600 text-blue-700 hover:bg-blue-50 font-bold text-xs text-center transition-colors";
const btnDangerSm =
  "flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs text-center transition-colors";
const btnLight =
  "px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm transition-colors";

export default function AdminDashboard({ user, settings, onSettingsUpdated }) {
  const [tab, setTab] = useState("settings");
  const [teachers, setTeachers] = useState([]);
  const [fees, setFees] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [notices, setNotices] = useState([]);
  const [homework, setHomework] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [msg, setMsg] = useState("");
  const [busy, setBusy] = useState(false);

  const [siteForm, setSiteForm] = useState({
    schoolName: "Indraprasth Public School",
    tagline: "",
    affiliation: "",
    address: "",
    phone: "",
    email: "",
    principalName: "",
    logoUrl: "",
  });
  const [logoFile, setLogoFile] = useState(null);

  const [heroForm, setHeroForm] = useState({
    title: "",
    subtitle: "",
    badge: "Admissions Open 2026–27",
    imageUrl: "",
  });
  const [heroFile, setHeroFile] = useState(null);
  const [editingHeroId, setEditingHeroId] = useState(null);

  const [tForm, setTForm] = useState({
    name: "", email: "", password: "", mobile: "", subject: "", qualification: "", experience: "", photoUrl: "",
  });
  const [tPhotoFile, setTPhotoFile] = useState(null);
  const [editingTeacherId, setEditingTeacherId] = useState(null);

  const [fForm, setFForm] = useState({
    className: "Class 1", feeTitle: "Primary Wing",
    admissionFee: "", monthlyFee: "", annualFee: "", transportFee: "", description: "",
  });
  const [editingFeeId, setEditingFeeId] = useState(null);

  const [gForm, setGForm] = useState({ title: "", category: "Campus", imageUrl: "" });
  const [gPhotoFile, setGPhotoFile] = useState(null);
  const [editingGalleryId, setEditingGalleryId] = useState(null);

  const [nForm, setNForm] = useState({ title: "", message: "", isPopup: true, isActive: true });
  const [editingNoticeId, setEditingNoticeId] = useState(null);

  const [hwForm, setHwForm] = useState({
    className: "Class 5",
    subject: "",
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });
  const [editingHwId, setEditingHwId] = useState(null);

  const [editingEnqId, setEditingEnqId] = useState(null);
  const [enqEditForm, setEnqEditForm] = useState({ status: "New", adminNotes: "" });

  useEffect(() => {
    if (settings) {
      setSiteForm({
        schoolName: settings.schoolName || "Indraprasth Public School",
        tagline: settings.tagline || "",
        affiliation: settings.affiliation || "",
        address: settings.address || "",
        phone: settings.phone || "",
        email: settings.email || "",
        principalName: settings.principalName || "",
        logoUrl: settings.logoUrl || "",
      });
    }
  }, [settings]);

  const loadData = async () => {
    try {
      const [t, f, g, n, h, eq] = await Promise.all([
        api.get("/teachers"),
        api.get("/fees"),
        api.get("/gallery"),
        api.get("/notifications?all=true"),
        api.get("/homework"),
        api.get("/enquiries"),
      ]);
      setTeachers(t.data);
      setFees(f.data);
      setGallery(g.data);
      setNotices(n.data);
      setHomework(h.data);
      setEnquiries(eq.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const showToast = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 3500);
  };

  // --- 1. SETTINGS & HERO ---
  const handleSaveSiteSettings = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(siteForm).forEach(([k, v]) => fd.append(k, v));
      if (logoFile) fd.append("logo", logoFile);
      await api.put("/settings", fd, { headers: { "Content-Type": "multipart/form-data" } });
      setLogoFile(null);
      showToast("School Details & Logo update ho gaye!");
      if (onSettingsUpdated) onSettingsUpdated();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving settings");
    } finally {
      setBusy(false);
    }
  };

  const handleRemoveLogo = async () => {
    if (!window.confirm("School Logo hatayein?")) return;
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("removeLogo", "true");
      await api.put("/settings", fd);
      showToast("Logo removed");
      if (onSettingsUpdated) onSettingsUpdated();
    } catch (err) {
      alert(err.response?.data?.message || "Error removing logo");
    } finally {
      setBusy(false);
    }
  };

  const handleSaveHeroSlide = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", heroForm.title);
      fd.append("subtitle", heroForm.subtitle);
      fd.append("badge", heroForm.badge);
      fd.append("imageUrl", heroForm.imageUrl);
      if (heroFile) fd.append("image", heroFile);

      if (editingHeroId) {
        await api.put(`/settings/hero/${editingHeroId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Hero Background Slide update ho gaya!");
      } else {
        await api.post("/settings/hero", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Naya Home Page Background upload ho gaya!");
      }
      setHeroForm({ title: "", subtitle: "", badge: "Admissions Open 2026–27", imageUrl: "" });
      setHeroFile(null);
      setEditingHeroId(null);
      if (onSettingsUpdated) onSettingsUpdated();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving hero background");
    } finally {
      setBusy(false);
    }
  };

  const startEditHero = (slide) => {
    setEditingHeroId(slide._id);
    setHeroForm({
      title: slide.title || "",
      subtitle: slide.subtitle || "",
      badge: slide.badge || "",
      imageUrl: slide.imageUrl || "",
    });
    setHeroFile(null);
  };

  const handleDeleteHeroSlide = async (slideId) => {
    if (!window.confirm("Is background image ko delete karein?")) return;
    await api.delete(`/settings/hero/${slideId}`);
    showToast("Hero slide deleted");
    if (onSettingsUpdated) onSettingsUpdated();
  };

  // --- 2. TEACHERS ---
  const handleSaveTeacher = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      Object.entries(tForm).forEach(([k, v]) => fd.append(k, v));
      if (tPhotoFile) fd.append("photo", tPhotoFile);

      if (editingTeacherId) {
        await api.put(`/teachers/${editingTeacherId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Teacher profile successfully update ho gayi!");
      } else {
        await api.post("/teachers", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Teacher successfully add ho gaya!");
      }
      setTForm({ name: "", email: "", password: "", mobile: "", subject: "", qualification: "", experience: "", photoUrl: "" });
      setTPhotoFile(null);
      setEditingTeacherId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving teacher");
    } finally {
      setBusy(false);
    }
  };

  const startEditTeacher = (t) => {
    setEditingTeacherId(t._id);
    setTForm({
      name: t.name || "",
      email: t.email || "",
      password: "",
      mobile: t.mobile || "",
      subject: t.subject || "",
      qualification: t.qualification || "",
      experience: t.experience || "",
      photoUrl: t.photo || "",
    });
    setTPhotoFile(null);
  };

  const handleDeleteTeacher = async (id) => {
    if (!window.confirm("Is teacher ko delete karein?")) return;
    await api.delete(`/teachers/${id}`);
    showToast("Teacher deleted");
    loadData();
  };

  // --- 3. FEES ---
  const handleSaveFee = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingFeeId) {
        await api.put(`/fees/${editingFeeId}`, fForm);
        showToast("Class fee card update ho gaya!");
      } else {
        await api.post("/fees", fForm);
        showToast("Naya class fee card add ho gaya!");
      }
      setFForm({
        className: "Class 1", feeTitle: "Primary Wing",
        admissionFee: "", monthlyFee: "", annualFee: "", transportFee: "", description: "",
      });
      setEditingFeeId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving fee");
    } finally {
      setBusy(false);
    }
  };

  const startEditFee = (f) => {
    setEditingFeeId(f._id);
    setFForm({
      className: f.className,
      feeTitle: f.feeTitle || "",
      admissionFee: f.admissionFee ?? "",
      monthlyFee: f.monthlyFee ?? "",
      annualFee: f.annualFee ?? "",
      transportFee: f.transportFee ?? "",
      description: f.description || "",
    });
  };

  const handleDeleteFee = async (id) => {
    if (!window.confirm("Is fee card ko delete karein?")) return;
    await api.delete(`/fees/${id}`);
    showToast("Fee card deleted");
    loadData();
  };

  // --- 4. GALLERY ---
  const handleSaveGallery = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const fd = new FormData();
      fd.append("title", gForm.title);
      fd.append("category", gForm.category);
      fd.append("imageUrl", gForm.imageUrl);
      if (gPhotoFile) fd.append("image", gPhotoFile);

      if (editingGalleryId) {
        await api.put(`/gallery/${editingGalleryId}`, fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Gallery card update ho gaya!");
      } else {
        await api.post("/gallery", fd, {
          headers: { "Content-Type": "multipart/form-data" },
        });
        showToast("Image upload ho gayi!");
      }
      setGForm({ title: "", category: "Campus", imageUrl: "" });
      setGPhotoFile(null);
      setEditingGalleryId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error uploading gallery image");
    } finally {
      setBusy(false);
    }
  };

  const startEditGallery = (g) => {
    setEditingGalleryId(g._id);
    setGForm({ title: g.title, category: g.category || "Campus", imageUrl: g.imageUrl || "" });
    setGPhotoFile(null);
  };

  const handleDeleteGallery = async (id) => {
    if (!window.confirm("Is image ko delete karein?")) return;
    await api.delete(`/gallery/${id}`);
    showToast("Gallery image deleted");
    loadData();
  };

  // --- 5. NOTICES ---
  const handleSaveNotice = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingNoticeId) {
        await api.put(`/notifications/${editingNoticeId}`, nForm);
        showToast("Notice update ho gaya!");
      } else {
        await api.post("/notifications", nForm);
        showToast("Notification publish ho gaya!");
      }
      setNForm({ title: "", message: "", isPopup: true, isActive: true });
      setEditingNoticeId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving notice");
    } finally {
      setBusy(false);
    }
  };

  const startEditNotice = (n) => {
    setEditingNoticeId(n._id);
    setNForm({ title: n.title, message: n.message, isPopup: n.isPopup, isActive: n.isActive });
  };

  const handleDeleteNotice = async (id) => {
    if (!window.confirm("Is notice ko delete karein?")) return;
    await api.delete(`/notifications/${id}`);
    showToast("Notice deleted");
    loadData();
  };

  // --- 6. HOMEWORK ---
  const handleSaveHomework = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      if (editingHwId) {
        await api.put(`/homework/${editingHwId}`, hwForm);
        showToast("Homework update ho gaya!");
      } else {
        await api.post("/homework", hwForm);
        showToast("Homework add ho gaya!");
      }
      setHwForm({
        className: "Class 5", subject: "", title: "", description: "",
        date: new Date().toISOString().split("T")[0],
      });
      setEditingHwId(null);
      loadData();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving homework");
    } finally {
      setBusy(false);
    }
  };

  const startEditHomework = (hw) => {
    setEditingHwId(hw._id);
    setHwForm({
      className: hw.className,
      subject: hw.subject,
      title: hw.title,
      description: hw.description,
      date: hw.date,
    });
  };

  const handleDeleteHomework = async (id) => {
    if (!window.confirm("Is homework ko delete karein?")) return;
    await api.delete(`/homework/${id}`);
    showToast("Homework deleted");
    loadData();
  };

  // --- 7. ENQUIRIES ---
  const startEditEnquiry = (eq) => {
    setEditingEnqId(eq._id);
    setEnqEditForm({ status: eq.status || "New", adminNotes: eq.adminNotes || "" });
  };

  const handleUpdateEnquiry = async (e) => {
    e.preventDefault();
    await api.put(`/enquiries/${editingEnqId}`, enqEditForm);
    setEditingEnqId(null);
    showToast("Application / Enquiry status updated!");
    loadData();
  };

  const handleDeleteEnquiry = async (id) => {
    if (!window.confirm("Is record ko delete karein?")) return;
    await api.delete(`/enquiries/${id}`);
    showToast("Enquiry deleted");
    loadData();
  };

  const PANEL_CARDS = [
    { id: "settings", icon: "🏫", title: "Branding & Hero BG", count: (settings?.heroSlides || []).length, sub: "Logo, Info & Hero Slides" },
    { id: "teachers", icon: "👨‍🏫", title: "Teachers Panel", count: teachers.length, sub: "Add, Edit & Delete Faculty" },
    { id: "fees", icon: "💰", title: "Fees Cards", count: fees.length, sub: "Admission, Monthly, Bus" },
    { id: "gallery", icon: "🖼️", title: "Photo Gallery", count: gallery.length, sub: "Cloudinary Campus Photos" },
    { id: "notices", icon: "📢", title: "Notices & Popups", count: notices.length, sub: "Circulars & Live Popups" },
    { id: "homework", icon: "📚", title: "Homework Panel", count: homework.length, sub: "Date & Class Homework" },
    { id: "enquiries", icon: "📝", title: "Admissions & Forms", count: enquiries.length, sub: "Submitted Enquiries" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* TOP WELCOME CARD */}
      <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-blue-900 text-white p-6 sm:p-7 shadow-xl mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold uppercase tracking-wider">
            🛡️ Admin Control Center
          </span>
          <h1 className="font-display font-black text-2xl sm:text-3xl mt-2">{siteForm.schoolName}</h1>
          <p className="text-sm text-blue-200 mt-1">
            Logged in as <strong className="text-white">{user.name}</strong> • Manage all school
            panels card-wise below
          </p>
        </div>
        <div className="rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 px-4 py-3 text-right">
          <strong className="block text-amber-300 text-xs uppercase tracking-wider">
            Auto-Logout Security Active
          </strong>
          <span className="text-xs text-slate-300">Tab close / 5-min idle → Home Page</span>
        </div>
      </div>

      {msg && (
        <div className="mb-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-5 py-3.5 text-sm font-bold shadow-sm">
          ✅ {msg}
        </div>
      )}

      {/* PANEL SELECTOR CARDS */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 mb-8">
        {PANEL_CARDS.map((p) => {
          const active = tab === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => setTab(p.id)}
              className={`rounded-2xl p-4 text-left transition-all border ${
                active
                  ? "bg-gradient-to-br from-navy-900 to-blue-900 text-white border-amber-400 shadow-lg -translate-y-0.5"
                  : "bg-white text-navy-900 border-slate-200 hover:border-blue-400 shadow-sm"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-2xl">{p.icon}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-extrabold ${
                    active ? "bg-amber-400 text-navy-950" : "bg-blue-50 text-blue-700"
                  }`}
                >
                  {p.count}
                </span>
              </div>
              <div className="font-display font-bold text-sm leading-tight">{p.title}</div>
              <div className={`text-[11px] mt-1 ${active ? "text-blue-200" : "text-slate-500"}`}>
                {p.sub}
              </div>
            </button>
          );
        })}
      </div>

      {/* PANEL 1: BRANDING & HERO */}
      {tab === "settings" && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* School Info Form */}
            <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-navy-900 p-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 mb-4">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold mb-1">
                  Card 1 • Identity & Logo
                </span>
                <h3 className="font-display font-bold text-xl text-navy-900">
                  School Name, Address & Logo
                </h3>
              </div>
              <form onSubmit={handleSaveSiteSettings} className="space-y-3.5">
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">School Name *</span>
                  <input
                    className={inputCls}
                    value={siteForm.schoolName}
                    onChange={(e) => setSiteForm({ ...siteForm, schoolName: e.target.value })}
                    required
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">School Address *</span>
                  <input
                    className={inputCls}
                    value={siteForm.address}
                    onChange={(e) => setSiteForm({ ...siteForm, address: e.target.value })}
                    required
                  />
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <label className="block">
                    <span className="block text-xs font-bold text-navy-900 mb-1">Mobile No.</span>
                    <input
                      className={inputCls}
                      value={siteForm.phone}
                      onChange={(e) => setSiteForm({ ...siteForm, phone: e.target.value })}
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-bold text-navy-900 mb-1">Email ID</span>
                    <input
                      className={inputCls}
                      value={siteForm.email}
                      onChange={(e) => setSiteForm({ ...siteForm, email: e.target.value })}
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">Affiliation Line</span>
                  <input
                    className={inputCls}
                    value={siteForm.affiliation}
                    onChange={(e) => setSiteForm({ ...siteForm, affiliation: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">Tagline</span>
                  <input
                    className={inputCls}
                    value={siteForm.tagline}
                    onChange={(e) => setSiteForm({ ...siteForm, tagline: e.target.value })}
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">Principal Name</span>
                  <input
                    className={inputCls}
                    value={siteForm.principalName}
                    onChange={(e) => setSiteForm({ ...siteForm, principalName: e.target.value })}
                  />
                </label>

                {siteForm.logoUrl && (
                  <div className="flex items-center justify-between rounded-xl bg-slate-50 border border-slate-200 p-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={getImageUrl(siteForm.logoUrl)}
                        alt="Logo"
                        className="w-11 h-11 rounded-full object-cover border"
                      />
                      <span className="text-xs font-bold text-navy-900">Active School Logo</span>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveLogo}
                      className="px-3 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-bold"
                    >
                      Delete Logo
                    </button>
                  </div>
                )}

                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">
                    Upload Logo (Cloudinary)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className={fileInputCls}
                    onChange={(e) => setLogoFile(e.target.files[0])}
                  />
                </label>
                <input
                  className={inputCls}
                  placeholder="Ya Direct Logo URL paste karein"
                  value={siteForm.logoUrl}
                  onChange={(e) => setSiteForm({ ...siteForm, logoUrl: e.target.value })}
                />
                <button type="submit" disabled={busy} className={btnPrimary}>
                  {busy ? "Saving..." : "Save School Info & Logo"}
                </button>
              </form>
            </div>

            {/* Hero Slide Form */}
            <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-blue-600 p-6 shadow-sm">
              <div className="border-b border-slate-100 pb-3 mb-4">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold mb-1">
                  Card 2 • Home Background
                </span>
                <h3 className="font-display font-bold text-xl text-navy-900">
                  {editingHeroId ? "Edit Home Page Background" : "Upload Home Page Background"}
                </h3>
              </div>
              <form onSubmit={handleSaveHeroSlide} className="space-y-3.5">
                <input
                  className={inputCls}
                  placeholder="Banner Heading *"
                  value={heroForm.title}
                  onChange={(e) => setHeroForm({ ...heroForm, title: e.target.value })}
                  required
                />
                <input
                  className={inputCls}
                  placeholder="Sub-heading / Description"
                  value={heroForm.subtitle}
                  onChange={(e) => setHeroForm({ ...heroForm, subtitle: e.target.value })}
                />
                <input
                  className={inputCls}
                  placeholder="Top Badge Text (e.g. Admissions Open 2026–27)"
                  value={heroForm.badge}
                  onChange={(e) => setHeroForm({ ...heroForm, badge: e.target.value })}
                />
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">
                    Upload Background Photo (Cloudinary)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className={fileInputCls}
                    onChange={(e) => setHeroFile(e.target.files[0])}
                  />
                </label>
                <input
                  className={inputCls}
                  placeholder="Ya Background Image URL paste karein"
                  value={heroForm.imageUrl}
                  onChange={(e) => setHeroForm({ ...heroForm, imageUrl: e.target.value })}
                />
                <div className="flex flex-wrap gap-2">
                  <button type="submit" disabled={busy} className={btnPrimary}>
                    {busy ? "Uploading..." : editingHeroId ? "Update Background" : "Upload Background"}
                  </button>
                  {editingHeroId && (
                    <button
                      type="button"
                      className={btnLight}
                      onClick={() => {
                        setEditingHeroId(null);
                        setHeroForm({ title: "", subtitle: "", badge: "Admissions Open 2026–27", imageUrl: "" });
                      }}
                    >
                      Cancel Edit
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>

          {/* Active Hero Slides Grid */}
          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
              Active Home Page Backgrounds ({(settings?.heroSlides || []).length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(settings?.heroSlides || []).map((slide) => (
                <div
                  key={slide._id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col justify-between"
                >
                  <div>
                    <img
                      src={getImageUrl(slide.imageUrl)}
                      alt={slide.title}
                      className="w-full h-36 object-cover rounded-xl mb-3"
                    />
                    <span className="inline-block px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[11px] font-bold">
                      {slide.badge}
                    </span>
                    <h4 className="font-display font-bold text-base text-navy-900 mt-1.5">
                      {slide.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">{slide.subtitle}</p>
                  </div>
                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                    <button type="button" className={btnOutlineSm} onClick={() => startEditHero(slide)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className={btnDangerSm}
                      onClick={() => handleDeleteHeroSlide(slide._id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 2: TEACHERS */}
      {tab === "teachers" && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-navy-900 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
              {editingTeacherId ? "Edit Teacher Profile" : "Add New Teacher (Cloudinary Upload)"}
            </h3>
            <form onSubmit={handleSaveTeacher} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
                <input
                  className={inputCls}
                  placeholder="Teacher Name *"
                  value={tForm.name}
                  onChange={(e) => setTForm({ ...tForm, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  className={inputCls}
                  placeholder="Login Email ID *"
                  value={tForm.email}
                  onChange={(e) => setTForm({ ...tForm, email: e.target.value })}
                  required
                />
                <input
                  type="password"
                  className={inputCls}
                  placeholder={editingTeacherId ? "New Password (optional)" : "Login Password *"}
                  value={tForm.password}
                  onChange={(e) => setTForm({ ...tForm, password: e.target.value })}
                  required={!editingTeacherId}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                <input
                  className={inputCls}
                  placeholder="Subject Name *"
                  value={tForm.subject}
                  onChange={(e) => setTForm({ ...tForm, subject: e.target.value })}
                  required
                />
                <input
                  className={inputCls}
                  placeholder="Qualification (M.Sc, B.Ed) *"
                  value={tForm.qualification}
                  onChange={(e) => setTForm({ ...tForm, qualification: e.target.value })}
                  required
                />
                <input
                  className={inputCls}
                  placeholder="Experience (6 Years) *"
                  value={tForm.experience}
                  onChange={(e) => setTForm({ ...tForm, experience: e.target.value })}
                  required
                />
                <input
                  className={inputCls}
                  placeholder="Mobile Number (Private)"
                  value={tForm.mobile}
                  onChange={(e) => setTForm({ ...tForm, mobile: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">
                    Upload Teacher Photo (Cloudinary)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    className={fileInputCls}
                    onChange={(e) => setTPhotoFile(e.target.files[0])}
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">
                    Ya Photo URL paste karein
                  </span>
                  <input
                    className={inputCls}
                    placeholder="https://..."
                    value={tForm.photoUrl}
                    onChange={(e) => setTForm({ ...tForm, photoUrl: e.target.value })}
                  />
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={busy} className={btnPrimary}>
                  {busy ? "Saving..." : editingTeacherId ? "Update Teacher Card" : "Add Teacher"}
                </button>
                {editingTeacherId && (
                  <button
                    type="button"
                    className={btnLight}
                    onClick={() => {
                      setEditingTeacherId(null);
                      setTForm({ name: "", email: "", password: "", mobile: "", subject: "", qualification: "", experience: "", photoUrl: "" });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-5">
              All Teachers ({teachers.length}) — Edit / Delete
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {teachers.map((t) => (
                <div
                  key={t._id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between text-center"
                >
                  <div>
                    <img
                      src={getImageUrl(t.photo)}
                      alt={t.name}
                      className="w-20 h-20 rounded-full object-cover border-3 border-blue-600 mx-auto shadow"
                    />
                    <h4 className="font-display font-bold text-base text-navy-900 mt-3">{t.name}</h4>
                    <span className="inline-block px-3 py-0.5 rounded-full bg-blue-100 text-blue-700 text-xs font-bold mt-1">
                      {t.subject}
                    </span>
                    <div className="mt-3 rounded-xl bg-white border border-slate-200 p-3 text-left text-xs text-slate-600 space-y-1">
                      <div>🎓 <strong>Qual:</strong> {t.qualification || "-"}</div>
                      <div>⏳ <strong>Exp:</strong> {t.experience || "-"}</div>
                      <div className="truncate">✉️ <strong>Login:</strong> {t.email}</div>
                      {t.mobile && <div>📞 <strong>Mob:</strong> {t.mobile}</div>}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                    <button type="button" className={btnOutlineSm} onClick={() => startEditTeacher(t)}>
                      Edit
                    </button>
                    <button type="button" className={btnDangerSm} onClick={() => handleDeleteTeacher(t._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 3: FEES */}
      {tab === "fees" && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-navy-900 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
              {editingFeeId ? "Edit Class Fee Card" : "Add Class Fee Card"}
            </h3>
            <form onSubmit={handleSaveFee} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">Select Class *</span>
                  <select
                    className={inputCls}
                    value={fForm.className}
                    onChange={(e) => setFForm({ ...fForm, className: e.target.value })}
                  >
                    {CLASSES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">Wing / Category *</span>
                  <input
                    className={inputCls}
                    placeholder="e.g. Primary Wing"
                    value={fForm.feeTitle}
                    onChange={(e) => setFForm({ ...fForm, feeTitle: e.target.value })}
                    required
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">🎟️ Admission (₹) *</span>
                  <input
                    type="number"
                    className={inputCls}
                    value={fForm.admissionFee}
                    onChange={(e) => setFForm({ ...fForm, admissionFee: e.target.value })}
                    required
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">📅 Monthly (₹) *</span>
                  <input
                    type="number"
                    className={inputCls}
                    value={fForm.monthlyFee}
                    onChange={(e) => setFForm({ ...fForm, monthlyFee: e.target.value })}
                    required
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">🏛️ Annual (₹) *</span>
                  <input
                    type="number"
                    className={inputCls}
                    value={fForm.annualFee}
                    onChange={(e) => setFForm({ ...fForm, annualFee: e.target.value })}
                    required
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">🚌 Transport (₹) *</span>
                  <input
                    type="number"
                    className={inputCls}
                    value={fForm.transportFee}
                    onChange={(e) => setFForm({ ...fForm, transportFee: e.target.value })}
                    required
                  />
                </label>
              </div>

              <input
                className={inputCls}
                placeholder="Additional Note (Smart class, labs, library, etc.)"
                value={fForm.description}
                onChange={(e) => setFForm({ ...fForm, description: e.target.value })}
              />

              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={busy} className={btnPrimary}>
                  {editingFeeId ? "Update Fee Card" : "Save Fee Card"}
                </button>
                {editingFeeId && (
                  <button
                    type="button"
                    className={btnLight}
                    onClick={() => {
                      setEditingFeeId(null);
                      setFForm({
                        className: "Class 1", feeTitle: "Primary Wing",
                        admissionFee: "", monthlyFee: "", annualFee: "", transportFee: "", description: "",
                      });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-5">
              All Class Fee Cards ({fees.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {fees.map((f) => (
                <div
                  key={f._id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-3 py-1 rounded-lg bg-blue-600 text-white text-xs font-bold">
                        {f.className}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                        {f.feeTitle}
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                        <span className="block text-slate-500 font-semibold">Admission</span>
                        <strong className="text-sm text-navy-900">₹{Number(f.admissionFee || 0).toLocaleString("en-IN")}</strong>
                      </div>
                      <div className="rounded-xl bg-blue-50 border border-blue-200 p-2.5">
                        <span className="block text-blue-700 font-semibold">Monthly</span>
                        <strong className="text-sm text-navy-900">₹{Number(f.monthlyFee || 0).toLocaleString("en-IN")}</strong>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                        <span className="block text-slate-500 font-semibold">Annual</span>
                        <strong className="text-sm text-navy-900">₹{Number(f.annualFee || 0).toLocaleString("en-IN")}</strong>
                      </div>
                      <div className="rounded-xl bg-white border border-slate-200 p-2.5">
                        <span className="block text-slate-500 font-semibold">Transport</span>
                        <strong className="text-sm text-navy-900">₹{Number(f.transportFee || 0).toLocaleString("en-IN")}</strong>
                      </div>
                    </div>
                    {f.description && <p className="text-xs text-slate-500 mt-3">{f.description}</p>}
                  </div>
                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                    <button type="button" className={btnOutlineSm} onClick={() => startEditFee(f)}>
                      Edit
                    </button>
                    <button type="button" className={btnDangerSm} onClick={() => handleDeleteFee(f._id)}>
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 4: GALLERY */}
      {tab === "gallery" && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-navy-900 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
              {editingGalleryId ? "Edit Gallery Photo" : "Upload Gallery Image (Cloudinary)"}
            </h3>
            <form onSubmit={handleSaveGallery} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <input
                  className={inputCls}
                  placeholder="Image Title *"
                  value={gForm.title}
                  onChange={(e) => setGForm({ ...gForm, title: e.target.value })}
                  required
                />
                <input
                  className={inputCls}
                  placeholder="Category (Campus / Sports / Labs / Events)"
                  value={gForm.category}
                  onChange={(e) => setGForm({ ...gForm, category: e.target.value })}
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">Select Photo File</span>
                  <input
                    type="file"
                    accept="image/*"
                    className={fileInputCls}
                    onChange={(e) => setGPhotoFile(e.target.files[0])}
                  />
                </label>
                <label className="block">
                  <span className="block text-xs font-bold text-navy-900 mb-1">Ya Image URL paste karein</span>
                  <input
                    className={inputCls}
                    placeholder="https://..."
                    value={gForm.imageUrl}
                    onChange={(e) => setGForm({ ...gForm, imageUrl: e.target.value })}
                  />
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={busy} className={btnPrimary}>
                  {busy ? "Uploading..." : editingGalleryId ? "Update Photo" : "Upload Photo"}
                </button>
                {editingGalleryId && (
                  <button
                    type="button"
                    className={btnLight}
                    onClick={() => {
                      setEditingGalleryId(null);
                      setGForm({ title: "", category: "Campus", imageUrl: "" });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-5">
              Uploaded Photos ({gallery.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {gallery.map((g) => (
                <div key={g._id} className="rounded-2xl bg-slate-50 border border-slate-200 p-3.5 flex flex-col justify-between">
                  <div>
                    <img src={getImageUrl(g.imageUrl)} alt={g.title} className="w-full h-36 object-cover rounded-xl mb-3" />
                    <div className="flex items-center justify-between gap-2">
                      <strong className="text-sm text-navy-900 truncate">{g.title}</strong>
                      <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-bold shrink-0">
                        {g.category}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3 pt-3 border-t border-slate-200">
                    <button type="button" className={btnOutlineSm} onClick={() => startEditGallery(g)}>Edit</button>
                    <button type="button" className={btnDangerSm} onClick={() => handleDeleteGallery(g._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 5: NOTICES */}
      {tab === "notices" && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-navy-900 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
              {editingNoticeId ? "Edit Notice / Popup" : "Publish Notice / Homepage Popup"}
            </h3>
            <form onSubmit={handleSaveNotice} className="space-y-4">
              <input
                className={inputCls}
                placeholder="Notice Title *"
                value={nForm.title}
                onChange={(e) => setNForm({ ...nForm, title: e.target.value })}
                required
              />
              <textarea
                rows="3"
                className={inputCls}
                placeholder="Notice Message *"
                value={nForm.message}
                onChange={(e) => setNForm({ ...nForm, message: e.target.value })}
                required
              />
              <div className="flex flex-wrap gap-5">
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-600"
                    checked={nForm.isPopup}
                    onChange={(e) => setNForm({ ...nForm, isPopup: e.target.checked })}
                  />
                  Homepage Popup ke roop mein dikhayein
                </label>
                <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-blue-600"
                    checked={nForm.isActive}
                    onChange={(e) => setNForm({ ...nForm, isActive: e.target.checked })}
                  />
                  Active (Website par visible rakhein)
                </label>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={busy} className={btnPrimary}>
                  {editingNoticeId ? "Update Notice" : "Publish Notice"}
                </button>
                {editingNoticeId && (
                  <button
                    type="button"
                    className={btnLight}
                    onClick={() => {
                      setEditingNoticeId(null);
                      setNForm({ title: "", message: "", isPopup: true, isActive: true });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-5">
              All Notices ({notices.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {notices.map((n) => (
                <div key={n._id} className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-400 text-navy-950 text-[11px] font-extrabold">
                        {n.isPopup ? "Popup + Notice" : "Notice"}
                      </span>
                      <span className={`text-xs font-bold ${n.isActive ? "text-emerald-600" : "text-slate-400"}`}>
                        {n.isActive ? "● Active" : "○ Hidden"}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-base text-navy-900">{n.title}</h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{n.message}</p>
                  </div>
                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                    <button type="button" className={btnOutlineSm} onClick={() => startEditNotice(n)}>Edit</button>
                    <button type="button" className={btnDangerSm} onClick={() => handleDeleteNotice(n._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 6: HOMEWORK */}
      {tab === "homework" && (
        <div className="space-y-6">
          <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-navy-900 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
              {editingHwId ? "Edit Homework" : "Add Class-Wise Homework"}
            </h3>
            <form onSubmit={handleSaveHomework} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                <select
                  className={inputCls}
                  value={hwForm.className}
                  onChange={(e) => setHwForm({ ...hwForm, className: e.target.value })}
                >
                  {CLASSES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
                <input
                  className={inputCls}
                  placeholder="Subject *"
                  value={hwForm.subject}
                  onChange={(e) => setHwForm({ ...hwForm, subject: e.target.value })}
                  required
                />
                <input
                  type="date"
                  className={inputCls}
                  value={hwForm.date}
                  onChange={(e) => setHwForm({ ...hwForm, date: e.target.value })}
                  required
                />
              </div>
              <input
                className={inputCls}
                placeholder="Homework Title *"
                value={hwForm.title}
                onChange={(e) => setHwForm({ ...hwForm, title: e.target.value })}
                required
              />
              <textarea
                rows="3"
                className={inputCls}
                placeholder="Homework Description *"
                value={hwForm.description}
                onChange={(e) => setHwForm({ ...hwForm, description: e.target.value })}
                required
              />
              <div className="flex flex-wrap gap-2">
                <button type="submit" disabled={busy} className={btnPrimary}>
                  {editingHwId ? "Update Homework" : "Publish Homework"}
                </button>
                {editingHwId && (
                  <button
                    type="button"
                    className={btnLight}
                    onClick={() => {
                      setEditingHwId(null);
                      setHwForm({
                        className: "Class 5", subject: "", title: "", description: "",
                        date: new Date().toISOString().split("T")[0],
                      });
                    }}
                  >
                    Cancel Edit
                  </button>
                )}
              </div>
            </form>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-5">
              All Homework ({homework.length})
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {homework.map((hw) => (
                <div key={hw._id} className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded-lg bg-blue-600 text-white text-xs font-bold">
                        {hw.className}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-xs font-bold">
                        📅 {hw.date}
                      </span>
                    </div>
                    <div className="text-xs font-extrabold text-blue-600 uppercase">{hw.subject}</div>
                    <h4 className="font-display font-bold text-base text-navy-900 mt-0.5">{hw.title}</h4>
                    <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">{hw.description}</p>
                    <div className="text-[11px] text-slate-500 mt-2">
                      By: <strong className="text-navy-900">{hw.teacherName || "Admin"}</strong>
                    </div>
                  </div>
                  <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                    <button type="button" className={btnOutlineSm} onClick={() => startEditHomework(hw)}>Edit</button>
                    <button type="button" className={btnDangerSm} onClick={() => handleDeleteHomework(hw._id)}>Delete</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PANEL 7: ENQUIRIES */}
      {tab === "enquiries" && (
        <div className="space-y-6">
          {editingEnqId && (
            <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-amber-400 p-6 shadow-sm">
              <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
                Update Application / Message Status
              </h3>
              <form onSubmit={handleUpdateEnquiry} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <select
                    className={inputCls}
                    value={enqEditForm.status}
                    onChange={(e) => setEnqEditForm({ ...enqEditForm, status: e.target.value })}
                  >
                    <option value="New">New</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Approved">Approved</option>
                    <option value="Closed">Closed</option>
                  </select>
                  <input
                    className={inputCls}
                    placeholder="Admin Remarks / Notes"
                    value={enqEditForm.adminNotes}
                    onChange={(e) => setEnqEditForm({ ...enqEditForm, adminNotes: e.target.value })}
                  />
                </div>
                <div className="flex gap-2">
                  <button type="submit" className={btnPrimary}>Save Status</button>
                  <button type="button" className={btnLight} onClick={() => setEditingEnqId(null)}>Cancel</button>
                </div>
              </form>
            </div>
          )}

          <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
            <h3 className="font-display font-bold text-xl text-navy-900 mb-5">
              Admissions & Contact Enquiries ({enquiries.length})
            </h3>
            {enquiries.length === 0 ? (
              <p className="text-slate-500 text-sm">
                Abhi koi admission form ya contact message submit nahi hua hai.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {enquiries.map((eq) => (
                  <div key={eq._id} className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between">
                    <div className="space-y-1.5 text-xs text-slate-600">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span
                          className={`px-2.5 py-0.5 rounded-lg text-white text-[11px] font-bold ${
                            eq.type === "admission" ? "bg-blue-600" : "bg-slate-600"
                          }`}
                        >
                          {eq.type === "admission" ? "Admission Form" : "Contact Form"}
                        </span>
                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            eq.status === "Approved"
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-amber-100 text-amber-800"
                          }`}
                        >
                          {eq.status}
                        </span>
                      </div>
                      <h4 className="font-display font-bold text-base text-navy-900">{eq.fullName}</h4>
                      {eq.parentName && <div>Parent: <strong>{eq.parentName}</strong></div>}
                      <div>{eq.className ? `Class: ${eq.className}` : `Subject: ${eq.subject || "General"}`}</div>
                      <div>📞 {eq.phone} {eq.email && `• ✉️ ${eq.email}`}</div>
                      {eq.previousSchool && <div>Prev School: {eq.previousSchool}</div>}
                      {eq.message && <p className="pt-1 text-slate-600">{eq.message}</p>}
                      {eq.adminNotes && (
                        <div className="rounded-lg bg-white border border-slate-200 p-2 mt-2">
                          <strong>Admin Note:</strong> {eq.adminNotes}
                        </div>
                      )}
                    </div>
                    <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                      <button type="button" className={btnOutlineSm} onClick={() => startEditEnquiry(eq)}>
                        Edit Status
                      </button>
                      <button type="button" className={btnDangerSm} onClick={() => handleDeleteEnquiry(eq._id)}>
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
