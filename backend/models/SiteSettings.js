const mongoose = require("mongoose");

const heroSlideSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  subtitle: { type: String, default: "", trim: true },
  badge: { type: String, default: "Admissions Open 2026–27", trim: true },
  imageUrl: { type: String, required: true },
});

const siteSettingsSchema = new mongoose.Schema(
  {
    schoolName: { type: String, default: "Indraprasth Public School", trim: true },
    tagline: { type: String, default: "Empowering Young Minds with Excellence, Discipline & Innovation", trim: true },
    affiliation: { type: String, default: "Affiliated to CBSE, New Delhi | Nursery to Class 12", trim: true },
    address: { type: String, default: "Gohad Chauraha, Bhind, Madhya Pradesh - 477116", trim: true },
    phone: { type: String, default: "+91 98260 45120", trim: true },
    email: { type: String, default: "info@indraprasthpublicschool.in", trim: true },
    principalName: { type: String, default: "Dr. Arvind Kumar Sharma", trim: true },
    logoUrl: { type: String, default: "" },
    heroSlides: {
      type: [heroSlideSchema],
      default: [
        {
          title: "Welcome to Indraprasth Public School",
          subtitle: "Shaping future leaders with modern smart classrooms, caring faculty, and holistic values from Nursery to Class 12.",
          badge: "Admissions Open 2026–27",
          imageUrl: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=1600&q=85",
        },
        {
          title: "Next-Gen Smart Classrooms & Digital Labs",
          subtitle: "Interactive visual learning, dedicated STEM labs, and daily digital homework updates.",
          badge: "Smart Campus • Gohad Chauraha",
          imageUrl: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1600&q=85",
        },
      ],
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("SiteSettings", siteSettingsSchema);
