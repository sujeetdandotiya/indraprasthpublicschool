import React, { useState, useEffect, useRef, useCallback } from "react";
import { Routes, Route, Navigate, useNavigate, useLocation } from "react-router-dom";
import api from "./api";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import FeesStructure from "./pages/FeesStructure";
import AdmissionPage from "./pages/AdmissionPage";
import ContactPage from "./pages/ContactPage";
import Login from "./pages/Login";
import AdminDashboard from "./pages/AdminDashboard";
import TeacherDashboard from "./pages/TeacherDashboard";

const INACTIVITY_LIMIT_MS = 5 * 60 * 1000; // 5 Minutes Auto-Logout
const TAB_SESSION_KEY = "ips_active_tab_session";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const tryScroll = () => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
          return true;
        }
        return false;
      };
      if (!tryScroll()) {
        const t = setTimeout(tryScroll, 200);
        return () => clearTimeout(t);
      }
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  const [user, setUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);
  const [settings, setSettings] = useState(null);
  const [toastMsg, setToastMsg] = useState("");
  const [remainingSec, setRemainingSec] = useState(300);

  const lastActivityRef = useRef(Date.now());
  const navigate = useNavigate();

  const showToast = useCallback((message) => {
    if (!message) return;
    setToastMsg(message);
  }, []);

  useEffect(() => {
    if (!toastMsg) return;
    const t = setTimeout(() => setToastMsg(""), 4500);
    return () => clearTimeout(t);
  }, [toastMsg]);

  const loadSettings = useCallback(async () => {
    try {
      const res = await api.get("/settings");
      setSettings(res.data);
      if (res.data?.schoolName) {
        document.title = `${res.data.schoolName} | Official Portal`;
      }
    } catch (err) {
      console.error("Failed to fetch site settings:", err);
    }
  }, []);

  // Verify per-tab sessionStorage + HttpOnly cookie on initial mount
  // Refresh (F5) preserves sessionStorage -> stays logged in.
  // Closing tab wipes sessionStorage -> opening new tab automatically logs out!
  useEffect(() => {
    loadSettings();

    const checkSession = async () => {
      const isTabActive = sessionStorage.getItem(TAB_SESSION_KEY) === "1";
      if (!isTabActive) {
        try {
          await api.post("/auth/logout");
        } catch {
          // ignore
        }
        setUser(null);
        setAuthChecking(false);
        return;
      }

      try {
        const res = await api.get("/auth/me");
        if (res.data?.user) {
          setUser(res.data.user);
          lastActivityRef.current = Date.now();
        } else {
          sessionStorage.removeItem(TAB_SESSION_KEY);
          setUser(null);
        }
      } catch {
        sessionStorage.removeItem(TAB_SESSION_KEY);
        setUser(null);
      } finally {
        setAuthChecking(false);
      }
    };

    checkSession();
  }, [loadSettings]);

  // Logout -> Always open Homepage ("/") directly!
  const handleLogout = useCallback(
    async (reason = "Successfully logged out.") => {
      sessionStorage.removeItem(TAB_SESSION_KEY);
      setUser(null);
      setRemainingSec(300);
      navigate("/", { replace: true });
      if (reason) showToast(reason);

      try {
        await api.post("/auth/logout");
      } catch {
        // Ignore network errors on logout
      }
    },
    [navigate, showToast]
  );

  // Listen to backend 401 session-expired events -> redirect directly to Homepage ("/")
  useEffect(() => {
    const onExpiredEvent = (e) => {
      if (user) {
        sessionStorage.removeItem(TAB_SESSION_KEY);
        setUser(null);
        setRemainingSec(300);
        navigate("/", { replace: true });
        showToast(e.detail || "Session expired due to 5 minutes of inactivity.");
      }
    };
    window.addEventListener("school:session-expired", onExpiredEvent);
    return () => window.removeEventListener("school:session-expired", onExpiredEvent);
  }, [user, navigate, showToast]);

  // 5-Minute Inactivity Auto-Logout Tracker
  useEffect(() => {
    if (!user) return;

    lastActivityRef.current = Date.now();
    setRemainingSec(300);

    const resetActivity = () => {
      lastActivityRef.current = Date.now();
    };

    const events = ["mousemove", "mousedown", "keydown", "scroll", "touchstart", "click"];
    events.forEach((ev) => window.addEventListener(ev, resetActivity, { passive: true }));

    const interval = setInterval(() => {
      const elapsed = Date.now() - lastActivityRef.current;
      const left = Math.max(0, Math.ceil((INACTIVITY_LIMIT_MS - elapsed) / 1000));
      setRemainingSec(left);

      if (elapsed >= INACTIVITY_LIMIT_MS) {
        handleLogout("Security Alert: 5 minute inactivity ke karan auto-logout ho gaya hai.");
      }
    }, 1000);

    return () => {
      events.forEach((ev) => window.removeEventListener(ev, resetActivity));
      clearInterval(interval);
    };
  }, [user, handleLogout]);

  if (authChecking) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-navy-950 via-navy-900 to-blue-950 text-white">
        <div className="w-12 h-12 rounded-full border-4 border-white/20 border-t-amber-400 animate-spin" />
        <p className="text-sm font-semibold tracking-wide text-blue-100">
          Loading Indraprasth Public School...
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <ScrollManager />

      <Navbar
        user={user}
        onLogout={handleLogout}
        settings={settings}
        remainingSec={remainingSec}
      />

      {/* Floating Logout / Session Toast on Homepage */}
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-[120] max-w-sm animate-popup-in">
          <div className="flex items-start gap-3 rounded-2xl bg-navy-900/95 backdrop-blur-xl text-white border border-amber-400/40 px-4 py-3.5 shadow-2xl">
            <span className="mt-0.5 text-lg">🔔</span>
            <p className="text-sm font-medium text-slate-100 leading-snug">{toastMsg}</p>
            <button
              type="button"
              onClick={() => setToastMsg("")}
              className="ml-2 text-slate-400 hover:text-white text-lg leading-none"
              aria-label="Dismiss"
            >
              ×
            </button>
          </div>
        </div>
      )}

      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home settings={settings} />} />
          <Route path="/fees-structure" element={<FeesStructure settings={settings} />} />
          <Route path="/admission" element={<AdmissionPage settings={settings} />} />
          <Route path="/contact" element={<ContactPage settings={settings} />} />
          <Route
            path="/login"
            element={
              user ? (
                <Navigate to={user.role === "admin" ? "/admin" : "/teacher"} replace />
              ) : (
                <Login
                  onLogin={(loggedUser) => {
                    sessionStorage.setItem(TAB_SESSION_KEY, "1");
                    setToastMsg("");
                    lastActivityRef.current = Date.now();
                    setUser(loggedUser);
                  }}
                  settings={settings}
                />
              )
            }
          />
          <Route
            path="/admin"
            element={
              user && user.role === "admin" ? (
                <AdminDashboard
                  user={user}
                  settings={settings}
                  onSettingsUpdated={loadSettings}
                />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route
            path="/teacher"
            element={
              user && user.role === "teacher" ? (
                <TeacherDashboard user={user} onUserUpdated={setUser} />
              ) : (
                <Navigate to="/" replace />
              )
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </div>
  );
}
