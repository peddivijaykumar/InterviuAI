import { useEffect, useState } from "react";
import "../styles/mcqtest.css";
import "../styles/global.css";

export default function MCQTest({ resumeId, onGoBack }) {
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [completed, setCompleted] = useState(false);

  useEffect(() => {
    fetch(`http://localhost:5000/api/question/${resumeId}`)
      .then(res => res.json())
      .then(data => setQuestions(data.questions || []))
      .catch(err => console.error(err));
  }, []);

  if (!questions.length) return <p className="loading">Loading...</p>;

  const q = questions[index];

  const handleAnswer = (selected) => {
    if (completed) return;

    if (selected === q.answer) {
      setScore((prev) => prev + 1);
    }

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setCompleted(true);
    }
  };

  return (
    <div className="mcq-container">
      <div className="mcq-card">
        <h2 className="mcq-title">📝 MCQ Test</h2>

        {completed ? (
          <div className="mcq-result">
            <h2 className="result-title">🎉 MCQ Completed</h2>
            <h3 className="score-text">
              Your Score: {score} / {questions.length}
            </h3>
          </div>
        ) : (
          <>
            {/* QUESTION */}
            <p className="question">
              Q{index + 1}: {q.question}
            </p>

            {/* OPTIONS */}
            <div className="options-container">
              {q.options.map((opt, i) => (
                <button
                  key={i}
                  className="option-btn"
                  onClick={() => handleAnswer(opt)}
                >
                  {opt}
                </button>
              ))}
            </div>

            {/* PROGRESS */}
            <p className="progress-text">
              Question {index + 1} of {questions.length}
            </p>
          </>
        )}

        {/* BACK BUTTON */}
        <button className="back-btn" onClick={onGoBack}>
          ⬅️ Go Back
        </button>
      </div>
    </div>
  );
}