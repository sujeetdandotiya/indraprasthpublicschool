const express = require("express");
const Homework = require("../models/Homework");
const { protect, teacherOrAdmin } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.className && req.query.className !== "All") {
      filter.className = req.query.className;
    }
    if (req.query.date && req.query.date.trim() !== "") {
      filter.date = req.query.date.trim();
    }
    const list = await Homework.find(filter).sort({ date: -1, createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, teacherOrAdmin, async (req, res) => {
  try {
    const { className, subject, title, description, date } = req.body;
    if (!className || !subject || !title || !description || !date) {
      return res.status(400).json({ message: "Sabhi fields zaroori hain" });
    }
    const hw = await Homework.create({
      className,
      subject,
      title,
      description,
      date,
      teacherId: req.user.id,
      teacherName: req.user.name,
    });
    res.status(201).json(hw);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", protect, teacherOrAdmin, async (req, res) => {
  try {
    const hw = await Homework.findById(req.params.id);
    if (!hw) return res.status(404).json({ message: "Homework not found" });

    if (req.user.role !== "admin" && String(hw.teacherId) !== String(req.user.id)) {
      return res.status(403).json({ message: "Aap sirf apna homework edit kar sakte hain" });
    }

    const { className, subject, title, description, date } = req.body;
    if (className) hw.className = className;
    if (subject) hw.subject = subject;
    if (title) hw.title = title;
    if (description) hw.description = description;
    if (date) hw.date = date;

    await hw.save();
    res.json(hw);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", protect, teacherOrAdmin, async (req, res) => {
  try {
    const hw = await Homework.findById(req.params.id);
    if (!hw) return res.status(404).json({ message: "Homework not found" });

    if (req.user.role !== "admin" && String(hw.teacherId) !== String(req.user.id)) {
      return res.status(403).json({ message: "Aap sirf apna homework delete kar sakte hain" });
    }

    await hw.deleteOne();
    res.json({ message: "Homework deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
