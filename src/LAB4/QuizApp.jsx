import React, { createContext, useEffect, useState } from "react";
import Question from "./Question";
import Result from "./Result";

export const AnswerContext = createContext();

const quizData = [
  {
    question: "What is ReactJS?",
    answers: [
      "A JavaScript library for building user interfaces",
      "A programming language",
      "A database management system",
    ],
    correctAnswer: "A JavaScript library for building user interfaces",
  },
  {
    question: "What is JSX?",
    answers: [
      "A programming language",
      "A file format",
      "A syntax extension for JavaScript",
    ],
    correctAnswer: "A syntax extension for JavaScript",
  },
];

function QuizApp() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  useEffect(() => {
    setSelectedAnswer("");
  }, [currentQuestion]);

  const handleNextQuestion = () => {
    if (selectedAnswer === "") {
      alert("Please select an answer!");
      return;
    }

    if (selectedAnswer === quizData[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    if (currentQuestion + 1 < quizData.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setIsFinished(true);
    }
  };

  const handleRestart = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setIsFinished(false);
  };

  return (
    <AnswerContext.Provider value={{ selectedAnswer, setSelectedAnswer }}>
      <div className="quiz-container">
        {isFinished ? (
          <Result score={score} total={quizData.length} onRestart={handleRestart} />
        ) : (
          <Question
            questionNumber={currentQuestion + 1}
            question={quizData[currentQuestion].question}
            answers={quizData[currentQuestion].answers}
            correctAnswer={quizData[currentQuestion].correctAnswer}
            onNext={handleNextQuestion}
          />
        )}
      </div>
    </AnswerContext.Provider>
  );
}

export default QuizApp;