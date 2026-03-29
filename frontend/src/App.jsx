import { useState } from "react";
import VoiceInterview from "./components/interviewpage";
import MCQTest from "./components/mcqtest";
import ResumeUpload from "./components/resumeupload";
import ChooseMode from "./choosemode";

export default function App() {
  const [resumeId, setResumeId] = useState(null);
  const [mode, setMode] = useState(null);

  console.log("DEBUG =>", { resumeId, mode });

  // STEP 1
  if (!resumeId) {
    return <ResumeUpload setResumeId={setResumeId} />;
  }

  // STEP 2
  if (resumeId && mode === null) {
    return <ChooseMode onSelect={setMode} />;
  }

  // STEP 3
  if (mode === "mcq") {
    return <MCQTest resumeId={resumeId} onGoBack={() => setMode(null)} />;
  }

  // STEP 4
  if (mode === "interview") {
    return <VoiceInterview resumeId={resumeId} onGoBack={() => setMode(null)} />;
  }

  return null;
}