import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

export default function MemoryMatch() {
  const emojis = ["🎮", "🎯", "🎲", "🎪", "🎨", "🎭", "🎬", "🎸"];
  const [cards, setCards] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    if (matched.length === emojis.length * 2) {
      setGameWon(true);
    }
  }, [matched]);

  const initializeGame = () => {
    const shuffled = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
    setCards(shuffled);
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setGameWon(false);
  };

  const handleCardClick = (index) => {
    if (flipped.includes(index) || matched.includes(index) || flipped.length === 2) return;

    const newFlipped = [...flipped, index];
    setFlipped(newFlipped);

    if (newFlipped.length === 2) {
      setMoves(moves + 1);
      
      if (cards[newFlipped[0]] === cards[newFlipped[1]]) {
        setMatched([...matched, newFlipped[0], newFlipped[1]]);
        setFlipped([]);
      } else {
        setTimeout(() => setFlipped([]), 1000);
      }
    }
  };

  return (
    <div className="text-center py-8">
      <h2 className="text-3xl font-bold mb-4">Memory Match Game</h2>
      <p className="text-lg text-gray-600 mb-6">Find matching pairs!</p>

      <div className="mb-6">
        <p className="text-xl font-bold text-indigo-600">Moves: {moves}</p>
      </div>

      <div className="grid grid-cols-4 gap-3 max-w-md mx-auto mb-8">
        {cards.map((card, index) => (
          <button
            key={index}
            onClick={() => handleCardClick(index)}
            className={`w-20 h-20 rounded-lg font-bold text-3xl transition-all ${
              flipped.includes(index) || matched.includes(index)
                ? "bg-indigo-500 text-white"
                : "bg-gray-300 hover:bg-gray-400"
            }`}
          >
            {flipped.includes(index) || matched.includes(index) ? card : "?"}
          </button>
        ))}
      </div>

      {gameWon && (
        <div className="mb-6 p-4 bg-green-100 border-2 border-green-500 rounded-lg">
          <p className="text-2xl font-bold text-green-600">🎉 You Won!</p>
          <p className="text-lg text-green-600">Completed in {moves} moves!</p>
        </div>
      )}

      {gameWon && (
        <button
          onClick={initializeGame}
          className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 transition mb-6"
        >
          Play Again
        </button>
      )}

      <Link to="/" className="px-6 py-3 bg-gray-600 text-white font-medium rounded-lg hover:bg-gray-700 transition inline-block">
        Back to Home
      </Link>
    </div>
  );
}
