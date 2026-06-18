import React, { useContext } from "react";
import { AnswerContext } from "./QuizApp";

function Question({ questionNumber, question, answers, correctAnswer, onNext }) {
  const { selectedAnswer, setSelectedAnswer } = useContext(AnswerContext);

  return (
    <div>
      <h2>Question {questionNumber}</h2>

      <p>{question}</p>

      <div className="answers">
        {answers.map((answer, index) => (
          <label key={index} className="answer-item">
            <input
              type="radio"
              name="answer"
              value={answer}
              checked={selectedAnswer === answer}
              onChange={(e) => setSelectedAnswer(e.target.value)}
            />
            {answer}
          </label>
        ))}
      </div>

      {selectedAnswer && (
        <p className={selectedAnswer === correctAnswer ? "correct" : "incorrect"}>
          {selectedAnswer === correctAnswer ? "Correct!" : "Incorrect!"}
        </p>
      )}

      <button onClick={onNext}>Next</button>
    </div>
  );
}

export default Question;