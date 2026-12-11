const mongoose = require("mongoose");

const feeSchema = new mongoose.Schema(
  {
    className: {
      type: String,
      required: true,
      enum: [
        "Nursery", "LKG", "UKG",
        "Class 1", "Class 2", "Class 3", "Class 4",
        "Class 5", "Class 6", "Class 7", "Class 8",
        "Class 9", "Class 10", "Class 11", "Class 12"
      ],
    },
    feeTitle: { type: String, required: true, trim: true, default: "Academic Wing" },
    admissionFee: { type: Number, required: true, default: 0 },
    monthlyFee: { type: Number, required: true, default: 0 },
    annualFee: { type: Number, required: true, default: 0 },
    transportFee: { type: Number, required: true, default: 0 },
    description: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Fee", feeSchema);
