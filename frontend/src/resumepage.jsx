// frontend/src/InterviewPage.jsx
import { useState } from "react";
import ResumeUpload from "./ResumeUpload"; // Upload resume component
import MCQTest from "./MCQTest"; // Your existing MCQ component
import VoiceInterview from "./VoiceInterview"; // 3D Voice interviewer component

export default function InterviewPage() {
  const [resumeId, setResumeId] = useState(null);
  const [mode, setMode] = useState(""); // "" | "mcq" | "interview"

  return (
    <div style={{ padding: "20px" }}>
      <h1>Welcome to Interview Portal</h1>

      {/* Upload Resume */}
      {!resumeId && (
        <div style={{ marginBottom: "20px" }}>
          <h3>Step 1: Upload your resume</h3>
          <ResumeUpload setResumeId={setResumeId} />
        </div>
      )}

      {/* Select Mode after resume upload */}
      {resumeId && !mode && (
        <div style={{ marginBottom: "20px" }}>
          <h3>Step 2: Choose Mode</h3>
          <button
            onClick={() => setMode("mcq")}
            style={{ marginRight: "10px", padding: "10px 20px" }}
          >
            Take MCQ Test
          </button>
          <button
            onClick={() => setMode("interview")}
            style={{ padding: "10px 20px" }}
          >
            Take 3D Voice Interview
          </button>
        </div>
      )}

      {/* Render MCQ Test */}
      {resumeId && mode === "mcq" && (
        <div>
          <h2>MCQ Test</h2>
          <MCQTest resumeId={resumeId} />
        </div>
      )}

      {/* Render Voice Interview */}
      {resumeId && mode === "interview" && (
        <div>
          <h2>3D Voice Interview</h2>
          <VoiceInterview resumeId={resumeId} />
        </div>
      )}
    </div>
  );
}