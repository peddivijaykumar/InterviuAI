import React, { useState } from "react";
import ResumeUpload from "../components/resumeupload";
import QuestionList from "../components/questionlist";


const Home = () => {
  const [questions, setQuestions] = useState([]);

  return (
    <div>
      <h1>Resume to DSA Questions</h1>
      <ResumeUpload onUpload={setQuestions} />
      <QuestionList questions={questions} />

    </div>
  );
};

export default Home;