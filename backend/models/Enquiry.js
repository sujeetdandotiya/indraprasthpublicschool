const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema(
  {
    type: { type: String, enum: ["admission", "contact"], required: true },
    fullName: { type: String, required: true, trim: true },
    parentName: { type: String, default: "", trim: true },
    email: { type: String, default: "", trim: true },
    phone: { type: String, required: true, trim: true },
    className: { type: String, default: "", trim: true },
    previousSchool: { type: String, default: "", trim: true },
    subject: { type: String, default: "", trim: true },
    message: { type: String, default: "", trim: true },
    status: { type: String, enum: ["New", "Contacted", "Approved", "Closed"], default: "New" },
    adminNotes: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Enquiry", enquirySchema);
