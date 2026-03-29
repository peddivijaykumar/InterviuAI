import express from "express";
const router = express.Router();

const questions = [
  { id: 1, question: "Tell me about yourself." },
  { id: 2, question: "What are your strengths?" },
  { id: 3, question: "Why do you want this job?" },
];

const resumeProgress = {};

router.get("/question/:resumeId", (req, res) => {
  const { resumeId } = req.params;

  if (!resumeId) {
    return res.status(400).json({ error: "resumeId missing" });
  }

  if (resumeProgress[resumeId] === undefined) {
  resumeProgress[resumeId] = 0;
}

  const index = resumeProgress[resumeId];

  if (index >= questions.length) {
    return res.json({ question: "Interview completed" });
  }

  const question = questions[index].question;
  resumeProgress[resumeId] += 1;

  res.json({ question });
});

// 🔥 NEW RESET ROUTE
router.post("/reset/:resumeId", (req, res) => {
  const { resumeId } = req.params;

  console.log("🔄 Resetting:", resumeId);

  delete resumeProgress[resumeId]; // 🔥 FULL RESET

  res.json({ message: "Reset done" });
});

router.post("/answer", (req, res) => {
  const { resumeId, answer } = req.body;

  console.log(`Answer received for ${resumeId}: ${answer}`);

  res.json({ success: true });
});

export default router;