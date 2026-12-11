const jwt = require("jsonwebtoken");

const SESSION_TIMEOUT_MS = 5 * 60 * 1000; // 5 minutes inactivity limit
const JWT_SECRET = () => process.env.JWT_SECRET || "indraprasth_public_school_super_secret_2026";

const getCookieOptions = () => ({
  httpOnly: true,
  sameSite: "lax",
  secure: process.env.NODE_ENV === "production",
});

const setAuthCookie = (res, token) => {
  // No maxAge/expires -> Session cookie (cleared when browser session closes)
  res.cookie("school_token", token, getCookieOptions());
};

const clearAuthCookie = (res) => {
  res.clearCookie("school_token", getCookieOptions());
};

const protect = (req, res, next) => {
  let token = req.cookies?.school_token;

  if (!token && req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res.status(401).json({ message: "Session expired ya logout ho chuka hai. Dobara login karein." });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET());
    req.user = decoded;

    // Sliding 5-minute window while active
    const refreshedToken = jwt.sign(
      { id: decoded.id, role: decoded.role, name: decoded.name },
      JWT_SECRET(),
      { expiresIn: "5m" }
    );
    setAuthCookie(res, refreshedToken);

    next();
  } catch (err) {
    clearAuthCookie(res);
    return res.status(401).json({ message: "Session expired (5 min inactivity). Please login again." });
  }
};

const optionalAuth = (req, res, next) => {
  const token = req.cookies?.school_token;
  if (token) {
    try {
      req.user = jwt.verify(token, JWT_SECRET());
    } catch {
      req.user = null;
    }
  }
  next();
};

const adminOnly = (req, res, next) => {
  if (req.user && req.user.role === "admin") {
    return next();
  }
  return res.status(403).json({ message: "Forbidden: Sirf Admin ko permission hai" });
};

const teacherOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "teacher" || req.user.role === "admin")) {
    return next();
  }
  return res.status(403).json({ message: "Forbidden: Teacher ya Admin access zaroori hai" });
};

module.exports = {
  protect,
  optionalAuth,
  adminOnly,
  teacherOrAdmin,
  setAuthCookie,
  clearAuthCookie,
  JWT_SECRET,
  SESSION_TIMEOUT_MS,
};
