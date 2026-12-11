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

export default function TeacherDashboard({ user, onUserUpdated }) {
  const [homework, setHomework] = useState([]);
  const [msg, setMsg] = useState("");
  const [editingHwId, setEditingHwId] = useState(null);
  const [showProfileEdit, setShowProfileEdit] = useState(false);

  const [form, setForm] = useState({
    className: "Class 5",
    subject: user.subject || "",
    title: "",
    description: "",
    date: new Date().toISOString().split("T")[0],
  });

  const [profileForm, setProfileForm] = useState({
    name: user.name || "",
    mobile: user.mobile || "",
    qualification: user.qualification || "",
    experience: user.experience || "",
    password: "",
  });
  const [profilePhotoFile, setProfilePhotoFile] = useState(null);

  const loadHomework = async () => {
    try {
      const res = await api.get("/homework");
      setHomework(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadHomework();
  }, []);

  const showToast = (text) => {
    setMsg(text);
    setTimeout(() => setMsg(""), 3500);
  };

  const handleSubmitHomework = async (e) => {
    e.preventDefault();
    try {
      if (editingHwId) {
        await api.put(`/homework/${editingHwId}`, form);
        showToast("Homework successfully update ho gaya!");
      } else {
        await api.post("/homework", form);
        showToast("Homework publish ho gaya! Ab yeh Home Page par dikhega.");
      }
      setForm({
        className: "Class 5",
        subject: user.subject || "",
        title: "",
        description: "",
        date: new Date().toISOString().split("T")[0],
      });
      setEditingHwId(null);
      loadHomework();
    } catch (err) {
      alert(err.response?.data?.message || "Error saving homework");
    }
  };

  const startEditHomework = (hw) => {
    setEditingHwId(hw._id);
    setForm({
      className: hw.className,
      subject: hw.subject,
      title: hw.title,
      description: hw.description,
      date: hw.date,
    });
  };

  const handleDeleteHomework = async (id) => {
    if (!window.confirm("Is homework ko delete karein?")) return;
    try {
      await api.delete(`/homework/${id}`);
      showToast("Homework deleted");
      loadHomework();
    } catch (err) {
      alert(err.response?.data?.message || "Cannot delete");
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const fd = new FormData();
      Object.entries(profileForm).forEach(([k, v]) => fd.append(k, v));
      if (profilePhotoFile) fd.append("photo", profilePhotoFile);

      const res = await api.put("/auth/profile", fd, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      if (onUserUpdated && res.data?.user) {
        onUserUpdated(res.data.user);
      }
      setProfilePhotoFile(null);
      setProfileForm((p) => ({ ...p, password: "" }));
      setShowProfileEdit(false);
      showToast("Teacher profile successfully update ho gayi!");
    } catch (err) {
      alert(err.response?.data?.message || "Error updating profile");
    }
  };

  const myHomeworkCount = homework.filter((h) => String(h.teacherId) === String(user.id)).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* PROFILE BANNER */}
      <div className="rounded-3xl bg-gradient-to-r from-navy-950 via-navy-900 to-blue-900 text-white p-6 sm:p-7 shadow-xl flex flex-wrap items-center justify-between gap-5">
        <div className="flex items-center gap-5 flex-wrap">
          <img
            src={getImageUrl(user.photo)}
            alt={user.name}
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover border-2 border-amber-400 shadow-lg bg-white"
          />
          <div>
            <span className="inline-block px-3 py-0.5 rounded-full bg-amber-400/20 border border-amber-400/40 text-amber-300 text-xs font-extrabold">
              👨‍🏫 Teacher Portal
            </span>
            <h1 className="font-display font-black text-2xl sm:text-3xl mt-1.5">{user.name}</h1>
            <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-blue-200">
              <span className="px-2.5 py-0.5 rounded-full bg-blue-600/40 text-white font-bold">
                {user.subject || "Faculty"}
              </span>
              <span>🎓 {user.qualification || "B.Ed"}</span>
              <span>•</span>
              <span>⏳ {user.experience || "5 Years"}</span>
            </div>
            <div className="text-xs text-slate-300 mt-1">
              ✉️ {user.email} {user.mobile && `• 📞 ${user.mobile}`}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setShowProfileEdit((prev) => !prev)}
          className="px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/25 text-white font-bold text-xs uppercase tracking-wide transition-all"
        >
          {showProfileEdit ? "Close Profile Edit" : "Edit My Profile / Password"}
        </button>
      </div>

      {/* STATS ROW */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-amber-400 p-5 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500">My Subject</span>
          <h3 className="font-display font-extrabold text-2xl text-navy-900 mt-1">
            {user.subject || "General"}
          </h3>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-blue-600 p-5 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500">Homework Published by Me</span>
          <h3 className="font-display font-extrabold text-2xl text-navy-900 mt-1">
            {myHomeworkCount}
          </h3>
        </div>
        <div className="rounded-2xl bg-white border border-slate-200 border-l-4 border-l-emerald-500 p-5 shadow-sm">
          <span className="text-xs font-bold uppercase text-slate-500">Session Security</span>
          <h3 className="font-display font-extrabold text-2xl text-navy-900 mt-1">
            Tab-Close + 5 Min
          </h3>
        </div>
      </div>

      {msg && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-5 py-3.5 text-sm font-bold">
          ✅ {msg}
        </div>
      )}

      {/* OPTIONAL EDIT PROFILE CARD */}
      {showProfileEdit && (
        <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-amber-400 p-6 shadow-sm">
          <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
            Edit My Teacher Profile & Password
          </h3>
          <form onSubmit={handleUpdateProfile} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                className={inputCls}
                placeholder="Teacher Name *"
                value={profileForm.name}
                onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                required
              />
              <input
                className={inputCls}
                placeholder="Mobile Number"
                value={profileForm.mobile}
                onChange={(e) => setProfileForm({ ...profileForm, mobile: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <input
                className={inputCls}
                placeholder="Qualification"
                value={profileForm.qualification}
                onChange={(e) => setProfileForm({ ...profileForm, qualification: e.target.value })}
              />
              <input
                className={inputCls}
                placeholder="Experience"
                value={profileForm.experience}
                onChange={(e) => setProfileForm({ ...profileForm, experience: e.target.value })}
              />
            </div>
            <input
              type="password"
              className={inputCls}
              placeholder="New Password (optional - change karne ke liye bharein)"
              value={profileForm.password}
              onChange={(e) => setProfileForm({ ...profileForm, password: e.target.value })}
            />
            <label className="block">
              <span className="block text-xs font-bold text-navy-900 mb-1">
                Update Profile Photo (Cloudinary)
              </span>
              <input
                type="file"
                accept="image/*"
                className={fileInputCls}
                onChange={(e) => setProfilePhotoFile(e.target.files[0])}
              />
            </label>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-sm shadow-md"
            >
              Save Profile Changes
            </button>
          </form>
        </div>
      )}

      {/* ADD / EDIT HOMEWORK CARD */}
      <div className="rounded-3xl bg-white border border-slate-200 border-t-4 border-t-navy-900 p-6 shadow-sm">
        <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[11px] font-extrabold mb-1">
          {editingHwId ? "Edit Homework" : "Add Homework"}
        </span>
        <h3 className="font-display font-bold text-xl text-navy-900 mb-4">
          {editingHwId ? "Edit Class-Wise Homework" : "Publish Class-Wise Homework"}
        </h3>
        <form onSubmit={handleSubmitHomework} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
            <select
              className={inputCls}
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
            >
              {CLASSES.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
            <input
              className={inputCls}
              placeholder="Subject *"
              value={form.subject}
              onChange={(e) => setForm({ ...form, subject: e.target.value })}
              required
            />
            <input
              type="date"
              className={inputCls}
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </div>
          <input
            className={inputCls}
            placeholder="Homework Title *"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <textarea
            rows="3"
            className={inputCls}
            placeholder="Homework Description *"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-sm shadow-md transition-all"
            >
              {editingHwId ? "Update Homework" : "Publish Homework"}
            </button>
            {editingHwId && (
              <button
                type="button"
                onClick={() => {
                  setEditingHwId(null);
                  setForm({
                    className: "Class 5",
                    subject: user.subject || "",
                    title: "",
                    description: "",
                    date: new Date().toISOString().split("T")[0],
                  });
                }}
                className="px-4 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm"
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* PUBLISHED HOMEWORK CARDS */}
      <div className="rounded-3xl bg-white border border-slate-200 p-6 shadow-sm">
        <h3 className="font-display font-bold text-xl text-navy-900 mb-5">
          Published Homework ({homework.length})
        </h3>
        {homework.length === 0 ? (
          <p className="text-slate-500 text-sm">Abhi koi homework add nahi hua hai.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {homework.map((hw) => {
              const isMine = String(hw.teacherId) === String(user.id);
              return (
                <div
                  key={hw._id}
                  className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col justify-between"
                >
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
                  </div>
                  {isMine && (
                    <div className="flex gap-2 mt-4 pt-3 border-t border-slate-200">
                      <button
                        type="button"
                        onClick={() => startEditHomework(hw)}
                        className="flex-1 py-2 px-3 rounded-xl border border-blue-600 text-blue-700 hover:bg-blue-50 font-bold text-xs"
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteHomework(hw._id)}
                        className="flex-1 py-2 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
