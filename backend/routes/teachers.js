const express = require("express");
const User = require("../models/User");
const { protect, optionalAuth, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { uploadToCloudinary } = require("../config/cloudinary");

const router = express.Router();

// GET /api/teachers (Public hides email & mobile; Admin gets full management details)
router.get("/", optionalAuth, async (req, res) => {
  try {
    const isAdmin = req.user && req.user.role === "admin";
    const projection = isAdmin ? "-password" : "-password -email -mobile";
    const teachers = await User.find({ role: "teacher" })
      .select(projection)
      .sort({ createdAt: -1 });
    res.json(teachers);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST /api/teachers (Admin only)
router.post("/", protect, adminOnly, upload.single("photo"), async (req, res) => {
  try {
    const { name, email, password, mobile, subject, qualification, experience, photoUrl } = req.body;
    if (!name || !email || !password || !subject) {
      return res.status(400).json({ message: "Teacher Name, Email, Password aur Subject required hain" });
    }

    const exists = await User.findOne({ email: email.toLowerCase().trim() });
    if (exists) {
      return res.status(400).json({ message: "Is email se user pehle se maujood hai" });
    }

    let photo = photoUrl || "";
    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "indraprasth_school/teachers");
      photo = uploaded.url;
    }

    const teacher = await User.create({
      name,
      email,
      password,
      role: "teacher",
      mobile: mobile || "",
      subject,
      qualification: qualification || "",
      experience: experience || "",
      photo,
    });

    const result = teacher.toObject();
    delete result.password;
    res.status(201).json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PUT /api/teachers/:id (Admin only)
router.put("/:id", protect, adminOnly, upload.single("photo"), async (req, res) => {
  try {
    const teacher = await User.findOne({ _id: req.params.id, role: "teacher" });
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });

    const { name, email, password, mobile, subject, qualification, experience, photoUrl } = req.body;

    if (email && email.toLowerCase().trim() !== teacher.email) {
      const duplicate = await User.findOne({ email: email.toLowerCase().trim(), _id: { $ne: teacher._id } });
      if (duplicate) {
        return res.status(400).json({ message: "Yeh email kisi aur user ke paas registered hai" });
      }
      teacher.email = email.toLowerCase().trim();
    }

    if (name) teacher.name = name;
    if (mobile !== undefined) teacher.mobile = mobile;
    if (subject) teacher.subject = subject;
    if (qualification !== undefined) teacher.qualification = qualification;
    if (experience !== undefined) teacher.experience = experience;
    if (password && password.trim().length > 0) teacher.password = password;

    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "indraprasth_school/teachers");
      teacher.photo = uploaded.url;
    } else if (photoUrl !== undefined && photoUrl.trim() !== "") {
      teacher.photo = photoUrl.trim();
    }

    await teacher.save();
    const result = teacher.toObject();
    delete result.password;
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE /api/teachers/:id (Admin only)
router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const teacher = await User.findOneAndDelete({ _id: req.params.id, role: "teacher" });
    if (!teacher) return res.status(404).json({ message: "Teacher not found" });
    res.json({ message: "Teacher deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
