import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function ColorMatch() {
  const colors = ["🔴", "🟡", "🔵", "🟢", "🟣", "🟠"];
  const colorNames = ["Red", "Yellow", "Blue", "Green", "Purple", "Orange"];
  
  const [gameStarted, setGameStarted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [targetColor, setTargetColor] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    let timer;
    if (gameStarted && timeLeft > 0 && !gameOver) {
      timer = setInterval(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameStarted) {
      setGameOver(true);
      setGameStarted(false);
    }
    return () => clearInterval(timer);
  }, [gameStarted, timeLeft, gameOver]);

  const startGame = () => {
    setGameStarted(true);
    setTimeLeft(30);
    setScore(0);
    setGameOver(false);
    setTargetColor(Math.floor(Math.random() * colors.length));
    setFeedback("");
  };

  const handleColorClick = (index) => {
    if (!gameStarted || gameOver) return;

    if (index === targetColor) {
      setScore(score + 1);
      setFeedback("✓ Correct!");
      setTimeout(() => setFeedback(""), 500);
      setTargetColor(Math.floor(Math.random() * colors.length));
    } else {
      setFeedback("✗ Wrong!");
      setTimeout(() => setFeedback(""), 500);
    }
  };

  const resetGame = () => {
    setGameStarted(false);
    setTimeLeft(30);
    setScore(0);
    setGameOver(false);
    setFeedback("");
    setTargetColor(0);
  };

  return (
    <div className="text-center py-8">
      <h2 className="text-3xl font-bold mb-4">Color Match Challenge</h2>
      <p className="text-lg text-gray-600 mb-6">Click the correct color as fast as you can!</p>

      <div className="mb-8">
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-6">
          <div className="p-4 bg-indigo-100 rounded-lg">
            <p className="text-sm text-gray-600">Time Left</p>
            <p className="text-3xl font-bold text-indigo-600">{timeLeft}s</p>
          </div>
          <div className="p-4 bg-green-100 rounded-lg">
            <p className="text-sm text-gray-600">Score</p>
            <p className="text-3xl font-bold text-green-600">{score}</p>
          </div>
        </div>

        {gameStarted && !gameOver && (
          <div className="p-6 bg-gray-100 rounded-lg max-w-md mx-auto mb-6">
            <p className="text-sm text-gray-600 mb-3">Find this color:</p>
            <p className="text-6xl mb-3">{colors[targetColor]}</p>
            <p className="text-xl font-bold text-gray-700">{colorNames[targetColor]}</p>
          </div>
        )}

        {feedback && (
          <div className={`text-2xl font-bold mb-4 ${feedback.includes("✓") ? "text-green-600" : "text-red-600"}`}>
            {feedback}
          </div>
        )}
      </div>

      {!gameStarted && !gameOver && (
        <button
          onClick={startGame}
          className="px-8 py-3 bg-indigo-600 text-white font-bold text-lg rounded-lg hover:bg-indigo-700 transition mb-8"
        >
          Start Game
        </button>
      )}

      {gameOver && (
        <div className="mb-8 p-6 bg-yellow-100 border-2 border-yellow-500 rounded-lg max-w-md mx-auto">
          <p className="text-2xl font-bold text-yellow-700">Game Over!</p>
          <p className="text-xl text-yellow-700 mb-4">Final Score: {score}</p>
          <button
            onClick={startGame}
            className="px-6 py-2 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition"
          >
            Play Again
          </button>
        </div>
      )}

      {gameStarted && !gameOver && (
        <div className="grid grid-cols-3 gap-3 max-w-md mx-auto mb-8">
          {colors.map((emoji, index) => (
            <button
              key={index}
              onClick={() => handleColorClick(index)}
              className="w-20 h-20 text-5xl rounded-lg font-bold transition hover:scale-110 bg-gray-200 hover:bg-gray-300"
            >
              {emoji}
            </button>
          ))}
        </div>
      )}

      <Link to="/" className="px-6 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition inline-block">
        Back to Home
      </Link>
    </div>
  );
}
