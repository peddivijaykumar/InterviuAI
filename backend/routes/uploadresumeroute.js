const express = require("express");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");
const Resume = require("../models/resume");

const router = express.Router();

// storage config
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage: storage });

// POST /api/upload-resume
router.post("/", upload.single("resume"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;

    // read PDF
    const dataBuffer = fs.readFileSync(filePath);
    const pdfData = await pdfParse(dataBuffer);

    const text = pdfData.text;

    // simple skill extraction (you can improve later)
    const skills = extractSkills(text);

    // save in MongoDB
    const newResume = new Resume({
      filename: req.file.filename,
      content: text,
      skills: skills,
    });

    const savedResume = await newResume.save();

    res.json({
      message: "Resume uploaded successfully",
      resumeId: savedResume._id,
      skills: skills,
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// simple keyword-based skill extraction
function extractSkills(text) {
  const skillList = [
    "javascript",
    "react",
    "node",
    "mongodb",
    "express",
    "java",
    "python",
    "c++",
    "html",
    "css",
    "sql",
  ];

  const lowerText = text.toLowerCase();

  return skillList.filter(skill => lowerText.includes(skill));
}

module.exports = router;