import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Computer Style Sheets",
      "Creative Style System",
      "Colorful Style Sheets"
    ],
    correctAnswer: 0
  },
  {
    question: "Which language runs in a browser?",
    options: ["Java", "C", "Python", "JavaScript"],
    correctAnswer: 3
  },
  {
    question: "What is React?",
    options: [
      "A CSS framework",
      "A JavaScript library",
      "A database",
      "An OS"
    ],
    correctAnswer: 1
  },
  {
    question: "Which hook manages state?",
    options: ["useRef", "useEffect", "useState", "useMemo"],
    correctAnswer: 2
  }
];

export default function App() {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [isLocked, setIsLocked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = questions[index];

  const handleOptionClick = (i) => {
    if (isLocked) return; 

    setSelected(i);
    setIsLocked(true);

    if (i === current.correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNext = () => {
    setSelected(null);
    setIsLocked(false);

    if (index + 1 < questions.length) {
      setIndex(index + 1);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setIndex(0);
    setSelected(null);
    setIsLocked(false);
    setScore(0);
    setFinished(false);
  };

  return (
    <div className="quiz-container">
      <h1>React Quiz Application</h1>

      {finished ? (
        <div className="result-box">
          <h2>Quiz Completed!</h2>
          <p className="score-text">Your Score: {score} / {questions.length}</p>
          <button className="btn" onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <>
          {/* -------- Progress Bar -------- */}
          <div className="progress-container">
            <div
              className="progress-bar"
              style={{ width: `${((index + 1) / questions.length) * 100}%` }}
            ></div>
          </div>

          <h3>Question {index + 1} of {questions.length}</h3>

          <p className="question">{current.question}</p>

          {/* -------- Options -------- */}
          <div className="options">
            {current.options.map((opt, i) => {
              let className = "option";

              if (isLocked) {
                if (i === current.correctAnswer) className += " correct";
                else if (i === selected) className += " incorrect";
              } else if (i === selected) {
                className += " selected";
              }

              return (
                <label
                  key={i}
                  className={className}
                  onClick={() => handleOptionClick(i)}
                >
                  <input
                    type="radio"
                    name="option"
                    checked={selected === i}
                    readOnly
                  />
                  {opt}
                </label>
              );
            })}
          </div>

          <button
            className={isLocked ? "btn" : "btn disabled"}
            disabled={!isLocked}
            onClick={handleNext}
          >
            Next
          </button>
        </>
      )}
    </div>
  );
}
