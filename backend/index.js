import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import uploadResumeRoutes from "./routes/uploadresumeroute.js";
import VoiceInterviewRoutes from "./routes/voiceinterviewroutes.js";
import questionRoutes from "./routes/questionroutes.js";

const app = express();

app.use(cors());
app.use(express.json());

// mongoose connection
mongoose
  .connect("mongodb://127.0.0.1:27017/interview")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log(err));

// serve uploaded files
app.use("/uploads", express.static("uploads"));

// routes
app.use("/api/upload-resume", uploadResumeRoutes);
app.use("/api/voice-interview",VoiceInterviewRoutes);
app.use("/api",questionRoutes);

app.listen(5000, () => console.log("✅ Server running on port 5000"));