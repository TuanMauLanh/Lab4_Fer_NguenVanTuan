import React from "react";

function Result({ score, total, onRestart }) {
  return (
    <div className="result">
      <h1>Quiz Completed!</h1>
      <h2>
        Your score: {score}/{total}
      </h2>

      <button onClick={onRestart}>Replay</button>
    </div>
  );
}

export default Result;