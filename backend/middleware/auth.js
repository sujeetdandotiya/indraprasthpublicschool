const jwt = require("jsonwebtoken");

const SESSION_TIMEOUT_MS = 7 * 24 * 60 * 60 * 1000; // 7 Days
const JWT_EXPIRES_IN = "7d";
const JWT_SECRET = () =>
  process.env.JWT_SECRET || "indraprasth_public_school_super_secret_2026";

const getCookieOptions = () => {
  const isProd = process.env.NODE_ENV === "production";
  return {
    httpOnly: true,
    sameSite: isProd ? "none" : "lax",
    secure: isProd,
  };
};

const setAuthCookie = (res, token) => {
  res.cookie("school_token", token, {
    ...getCookieOptions(),
    maxAge: SESSION_TIMEOUT_MS,
  });
};

const clearAuthCookie = (res) => {
  res.clearCookie("school_token", getCookieOptions());
};

const protect = (req, res, next) => {
  let token = req.cookies?.school_token;

  if (
    !token &&
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  if (!token) {
    return res
      .status(401)
      .json({
        message: "Session expired ya logout ho chuka hai. Dobara login karein.",
      });
  }

  try {
    const decoded = jwt.verify(token, JWT_SECRET());
    req.user = decoded;

    // Sliding 7-day window while active
    const refreshedToken = jwt.sign(
      { id: decoded.id, role: decoded.role, name: decoded.name },
      JWT_SECRET(),
      { expiresIn: JWT_EXPIRES_IN },
    );
    setAuthCookie(res, refreshedToken);

    next();
  } catch (err) {
    clearAuthCookie(res);
    return res
      .status(401)
      .json({ message: "Session expired. Please login again." });
  }
};

const optionalAuth = (req, res, next) => {
  let token = req.cookies?.school_token;
  if (
    !token &&
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer ")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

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
  return res
    .status(403)
    .json({ message: "Forbidden: Sirf Admin ko permission hai" });
};

const teacherOrAdmin = (req, res, next) => {
  if (req.user && (req.user.role === "teacher" || req.user.role === "admin")) {
    return next();
  }
  return res
    .status(403)
    .json({ message: "Forbidden: Teacher ya Admin access zaroori hai" });
};

module.exports = {
  protect,
  optionalAuth,
  adminOnly,
  teacherOrAdmin,
  setAuthCookie,
  clearAuthCookie,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  SESSION_TIMEOUT_MS,
};
