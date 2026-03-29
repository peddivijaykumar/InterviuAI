const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  filename: String,
  content: String,
  skills: [String],
  uploadedAt: {
    type: Date,
    default: Date.now,
  },
});

const Resume = mongoose.model("Resume", ResumeSchema);

module.exports = Resume;