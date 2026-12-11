const express = require("express");
const Enquiry = require("../models/Enquiry");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const {
      type, fullName, parentName, email, phone,
      className, previousSchool, subject, message,
    } = req.body;

    if (!type || !fullName || !phone) {
      return res.status(400).json({ message: "Naam aur Mobile Number zaroori hain" });
    }

    const enquiry = await Enquiry.create({
      type,
      fullName,
      parentName: parentName || "",
      email: email || "",
      phone,
      className: className || "",
      previousSchool: previousSchool || "",
      subject: subject || "",
      message: message || "",
    });

    res.status(201).json({
      message:
        type === "admission"
          ? "Admission application successfully submit ho gayi hai! School office jald sampark karega."
          : "Aapka message send ho gaya hai! Dhanyavaad.",
      enquiry,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get("/", protect, adminOnly, async (req, res) => {
  try {
    const list = await Enquiry.find().sort({ createdAt: -1 });
    res.json(list);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const updated = await Enquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: "Record not found" });
    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const deleted = await Enquiry.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Record not found" });
    res.json({ message: "Enquiry deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
