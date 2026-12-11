const mongoose = require("mongoose");

const homeworkSchema = new mongoose.Schema(
  {
    className: { type: String, required: true, trim: true },
    subject: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    teacherId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    teacherName: { type: String, default: "" },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Homework", homeworkSchema);
