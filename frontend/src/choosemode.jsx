import React from "react";
import "./index.css";

export default function ChooseMode({ onSelect }) {
  return (
    <div className="choose-container">
      <div className="choose-card">
        
        <h2 className="choose-title">🎯 Select Your Interview Mode </h2>

        <div className="button-group">
          <button
            className="mode-btn mcq-btn"
            onClick={() => onSelect("mcq")}
          >
            📝  Start MCQ Test
          </button>

          <button
            className="mode-btn interview-btn"
            onClick={() => onSelect("interview")}
          >
            🤖 Start voice mode Interview
          </button>
        </div>

      </div>
    </div>
  );
}