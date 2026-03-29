const express = require("express");
const Resume = require("../models/resume");
const { getRelevantQuestions } = require("../vectordb");

const router = express.Router();

router.get("/question/:resumeId", async (req, res) => {
  try {
    const resume = await Resume.findById(req.params.resumeId);

    const skills = resume.skills;

    console.log("SKILLS:", skills); // 🔍

    const questions = getRelevantQuestions(skills);

    // console.log("QUESTIONS COUNT:", questions.length); // 🔍

    res.json({ questions });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Failed to fetch questions" });
  }
});

module.exports = router;