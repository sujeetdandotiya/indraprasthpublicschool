const express = require("express");
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const {
  protect,
  setAuthCookie,
  clearAuthCookie,
  JWT_SECRET,
  JWT_EXPIRES_IN,
  SESSION_TIMEOUT_MS,
} = require("../middleware/auth");
const upload = require("../middleware/upload");
const { uploadToCloudinary } = require("../config/cloudinary");

const router = express.Router();

// POST /api/auth/login
router.post("/login", async (req, res) => {
  try {
    const { email, password, role } = req.body;
    if (!email || !password) {
      return res
        .status(400)
        .json({ message: "Email aur password zaroori hain" });
    }

    const user = await User.findOne({ email: email.toLowerCase().trim() });
    if (!user) {
      return res.status(401).json({ message: "Invalid email ya password" });
    }

    if (role && user.role !== role) {
      return res
        .status(403)
        .json({ message: `Yeh account ${role} portal ke liye nahi hai` });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid email ya password" });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role, name: user.name },
      JWT_SECRET(),
      { expiresIn: JWT_EXPIRES_IN },
    );

    setAuthCookie(res, token);

    res.json({
      token,
      expiresInMs: SESSION_TIMEOUT_MS,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        mobile: user.mobile,
        subject: user.subject,
        qualification: user.qualification,
        experience: user.experience,
        photo: user.photo,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/auth/logout
router.post("/logout", (req, res) => {
  clearAuthCookie(res);
  res.json({ message: "Logged out successfully" });
});

// GET /api/auth/me
router.get("/me", protect, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) {
      clearAuthCookie(res);
      return res.status(404).json({ message: "User not found" });
    }
    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        mobile: user.mobile,
        subject: user.subject,
        qualification: user.qualification,
        experience: user.experience,
        photo: user.photo,
      },
      expiresInMs: SESSION_TIMEOUT_MS,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/auth/profile
router.put("/profile", protect, upload.single("photo"), async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const { name, mobile, qualification, experience, password } = req.body;
    if (name) user.name = name;
    if (mobile !== undefined) user.mobile = mobile;
    if (qualification !== undefined) user.qualification = qualification;
    if (experience !== undefined) user.experience = experience;
    if (password && password.trim().length >= 4) {
      user.password = password;
    }

    if (req.file) {
      const uploaded = await uploadToCloudinary(
        req.file.buffer,
        "indraprasth_school/profiles",
      );
      user.photo = uploaded.url;
    }

    await user.save();
    res.json({
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        mobile: user.mobile,
        subject: user.subject,
        qualification: user.qualification,
        experience: user.experience,
        photo: user.photo,
      },
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
