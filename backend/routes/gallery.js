const express = require("express");
const Gallery = require("../models/Gallery");
const { protect, adminOnly } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { uploadToCloudinary } = require("../config/cloudinary");

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const images = await Gallery.find().sort({ createdAt: -1 });
    res.json(images);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post("/", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const { title, category, imageUrl } = req.body;
    let finalUrl = imageUrl || "";
    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "indraprasth_school/gallery");
      finalUrl = uploaded.url;
    }
    if (!title || !finalUrl) {
      return res.status(400).json({ message: "Title aur Image zaroori hain" });
    }
    const item = await Gallery.create({
      title,
      category: category || "Campus",
      imageUrl: finalUrl,
    });
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put("/:id", protect, adminOnly, upload.single("image"), async (req, res) => {
  try {
    const item = await Gallery.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Gallery image not found" });

    const { title, category, imageUrl } = req.body;
    if (title) item.title = title;
    if (category) item.category = category;

    if (req.file) {
      const uploaded = await uploadToCloudinary(req.file.buffer, "indraprasth_school/gallery");
      item.imageUrl = uploaded.url;
    } else if (imageUrl && imageUrl.trim() !== "") {
      item.imageUrl = imageUrl.trim();
    }

    await item.save();
    res.json(item);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete("/:id", protect, adminOnly, async (req, res) => {
  try {
    const item = await Gallery.findByIdAndDelete(req.params.id);
    if (!item) return res.status(404).json({ message: "Image not found" });
    res.json({ message: "Image deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
