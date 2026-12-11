const express = require("express");
const Fee = require("../models/Fee");
const { protect, adminOnly } = require("../middleware/auth");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const filter = {};
    if (req.query.className && req.query.className !== "All") {
      filter.className = req.query.className;
    }
    const fees = await Fee.find(filter).sort({ createdAt: 1 });
    res.json(fees);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, adminOnly, async (req, res) => {
  try {
    const { className, feeTitle, admissionFee, monthlyFee, annualFee, transportFee, description } = req.body;
    if (!className || monthlyFee === undefined || monthlyFee === "") {
      return res.status(400).json({ message: "Class aur Monthly Fee zaroori hain" });
    }
    const fee = await Fee.create({
      className,
      feeTitle: feeTitle || "Academic Wing",
      admissionFee: Number(admissionFee || 0),
      monthlyFee: Number(monthlyFee || 0),
      annualFee: Number(annualFee || 0),
      transportFee: Number(transportFee || 0),
      description: description || "",
    });
    res.status(201).json(fee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", protect, adminOnly, async (req, res) => {
  try {
    const updateData = { ...req.body };
    if (updateData.admissionFee !== undefined) updateData.admissionFee = Number(updateData.admissionFee);
    if (updateData.monthlyFee !== undefined) updateData.monthlyFee = Number(updateData.monthlyFee);
    if (updateData.annualFee !== undefined) updateData.annualFee = Number(updateData.annualFee);
    if (updateData.transportFee !== undefined) updateData.transportFee = Number(updateData.transportFee);

    const fee = await Fee.findByIdAndUpdate(req.params.id, updateData, { new: true, runValidators: true });
    if (!fee) return res.status(404).json({ message: "Fee record not found" });
    res.json(fee);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const fee = await Fee.findByIdAndDelete(req.params.id);
    if (!fee) return res.status(404).json({ message: "Fee record not found" });
    res.json({ message: "Fee record deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
