import { useState } from "react";
import "../styles/resumeupload.css";
 import "../styles/global.css"

export default function ResumeUpload({ setResumeId }) {
  const [file, setFile] = useState(null);

  const handleUpload = async () => {
    console.log("UPLOAD CLICKED");

    if (!file) return alert("Select file");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      const res = await fetch("http://localhost:5000/api/upload-resume", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();

      console.log("RESPONSE:", data);

      if (data.resumeId) {
        setResumeId(data.resumeId);
      }

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="container">
      <div className="card">
        <h2 className="title">📄 Upload Resume</h2>

        <div className="upload-box">
          <input
            className="file-input"
            type="file"
            onChange={(e) => {
              console.log("FILE:", e.target.files[0]);
              setFile(e.target.files[0]);
            }}
          />
          <p className="upload-text">Drag & drop or click to upload</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleUpload}
        >
          Upload
        </button>
      </div>
    </div>
  );
}