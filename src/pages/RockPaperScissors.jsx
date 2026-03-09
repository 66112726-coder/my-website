import { Link } from "react-router-dom";
import { useState } from "react";

export default function Calculator() {
  const choices = ["Rock", "Paper", "Scissors"];
  const emojis = { Rock: "🪨", Paper: "📄", Scissors: "✂️" };

  const [playerChoice, setPlayerChoice] = useState(null);
  const [computerChoice, setComputerChoice] = useState(null);
  const [result, setResult] = useState("");
  const [playerScore, setPlayerScore] = useState(0);
  const [computerScore, setComputerScore] = useState(0);
  const [gameMessage, setGameMessage] = useState("Pick your move!");

  const getWinner = (player, computer) => {
    if (player === computer) return "tie";
    if (
      (player === "Rock" && computer === "Scissors") ||
      (player === "Paper" && computer === "Rock") ||
      (player === "Scissors" && computer === "Paper")
    ) {
      return "win";
    }
    return "lose";
  };

  const handlePlay = (choice) => {
    const randomComputerChoice = choices[Math.floor(Math.random() * choices.length)];
    setPlayerChoice(choice);
    setComputerChoice(randomComputerChoice);

    const gameResult = getWinner(choice, randomComputerChoice);

    if (gameResult === "tie") {
      setGameMessage("It's a tie! 🤝");
      setResult("tie");
    } else if (gameResult === "win") {
      setPlayerScore(playerScore + 1);
      setGameMessage("You win this round! 🎉");
      setResult("win");
    } else {
      setComputerScore(computerScore + 1);
      setGameMessage("Computer wins this round! 🤖");
      setResult("lose");
    }
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setComputerChoice(null);
    setResult("");
    setPlayerScore(0);
    setComputerScore(0);
    setGameMessage("Pick your move!");
  };

  return (
    <div className="text-center py-8">
      <h2 className="text-4xl font-bold mb-6">Rock, Paper, Scissors</h2>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto mb-8">
        <div className="p-4 bg-blue-100 rounded-lg">
          <p className="text-sm text-gray-600">Your Score</p>
          <p className="text-3xl font-bold text-blue-600">{playerScore}</p>
        </div>
        <div className="p-4 bg-red-100 rounded-lg">
          <p className="text-sm text-gray-600">Computer Score</p>
          <p className="text-3xl font-bold text-red-600">{computerScore}</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-lg mb-8">
        <p className="text-xl font-bold text-gray-700 mb-6">{gameMessage}</p>

        {playerChoice && computerChoice && (
          <div className="grid grid-cols-2 gap-8 mb-8">
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Your Choice</p>
              <p className="text-6xl">{emojis[playerChoice]}</p>
              <p className="text-lg font-bold mt-2">{playerChoice}</p>
            </div>
            <div className="text-center">
              <p className="text-sm text-gray-600 mb-2">Computer Choice</p>
              <p className="text-6xl">{emojis[computerChoice]}</p>
              <p className="text-lg font-bold mt-2">{computerChoice}</p>
            </div>
          </div>
        )}

        <div className="flex gap-4 justify-center mb-6 flex-wrap">
          {choices.map((choice) => (
            <button
              key={choice}
              onClick={() => handlePlay(choice)}
              className={`px-6 py-3 font-bold text-lg rounded-lg transition ${
                playerChoice === choice
                  ? "bg-indigo-600 text-white"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
            >
              {emojis[choice]} {choice}
            </button>
          ))}
        </div>

        <button
          onClick={resetGame}
          className="px-6 py-3 bg-orange-600 text-white font-bold rounded-lg hover:bg-orange-700 transition"
        >
          Reset Score
        </button>
      </div>

      <Link to="/" className="px-6 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition inline-block">
        Back to Home
      </Link>
    </div>
  );
}
