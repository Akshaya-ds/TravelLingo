import { useParams } from "react-router-dom";
import { useState } from "react";
import { phrasesData } from "../data/phrases";

function shuffle(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function Quiz() {
  const { country, category } = useParams();

  const questions =
    phrasesData?.[country]?.[category] || [];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [finished, setFinished] =
    useState(false);

  if (questions.length === 0) {
    return (
      <div className="phrases-page">
        <h1>No Quiz Available</h1>
      </div>
    );
  }

  const currentQuestion =
    questions[current];

  const options = shuffle([
    currentQuestion.eng,
    ...shuffle(
      questions
        .filter(
          (q) =>
            q.eng !== currentQuestion.eng
        )
        .slice(0, 3)
        .map((q) => q.eng)
    ),
  ]);

  const handleAnswer = (answer) => {
    if (
      answer === currentQuestion.eng
    ) {
      setScore(score + 1);
    }

    if (
      current <
      questions.length - 1
    ) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  const progress =
    ((current + 1) /
      questions.length) *
    100;

  if (finished) {
    return (
      <div className="phrases-page">

        <div className="result-card">

          <h1>🏆 Quiz Complete</h1>

          <h2>
            Score: {score} /{" "}
            {questions.length}
          </h2>

          {score >= 8 && (
            <h3>
              👑 Language Legend
            </h3>
          )}

          {score >= 6 &&
            score < 8 && (
              <h3>
                🥇 Travel Master
              </h3>
            )}

          {score >= 4 &&
            score < 6 && (
              <h3>
                🥈 Explorer
              </h3>
            )}

          {score < 4 && (
            <h3>
              🥉 Beginner Traveler
            </h3>
          )}

        </div>

      </div>
    );
  }

  return (
    <div className="phrases-page">

      <h1>🎯 Travel Challenge</h1>

      <h2>
        {country} • {category}
      </h2>

      <div className="progress-container">
        <div
          className="progress-bar"
          style={{
            width: `${progress}%`,
          }}
        />
      </div>

      <p className="question-count">
        Question {current + 1} of{" "}
        {questions.length}
      </p>

      <div className="quiz-card">

        <h3>
          🌍 Select the meaning of
        </h3>

        <div className="native-word">
          {
            currentQuestion.native
          }
        </div>

      </div>

      <div className="options-grid">

        {options.map(
          (option, index) => (
            <button
              key={index}
              className="option-btn"
              onClick={() =>
                handleAnswer(option)
              }
            >
              {option}
            </button>
          )
        )}

      </div>

    </div>
  );
}

export default Quiz;