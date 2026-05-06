import React, { useState } from "react";
import "./App.css";

import Board from "./components/Board";
import History from "./components/History";
import Status from "./components/Status";

function App() {
  const [history, setHistory] = useState([
    Array(9).fill(null),
  ]);

  const [stepNumber, setStepNumber] = useState(0);
  const [xIsNext, setXIsNext] = useState(true);

  const currentSquares = history[stepNumber];

  // Winner
  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];

      if (
        squares[a] &&
        squares[a] === squares[b] &&
        squares[a] === squares[c]
      ) {
        return squares[a];
      }
    }

    return null;
  };

  const winner = calculateWinner(currentSquares);

  // Click square
  const handleClick = (index) => {
    const squares = [...currentSquares];

    if (winner || squares[index]) return;

    squares[index] = xIsNext ? "X" : "O";

    const newHistory = history.slice(0, stepNumber + 1);

    setHistory([...newHistory, squares]);
    setStepNumber(newHistory.length);
    setXIsNext(!xIsNext);
  };

  // Restart
  const handleRestart = () => {
    setHistory([Array(9).fill(null)]);
    setStepNumber(0);
    setXIsNext(true);
  };

  // Go history
  const jumpTo = (move) => {
    setStepNumber(move);
    setXIsNext(move % 2 === 0);
  };

  return (
    <div className="app">
      <h1>Tic Tac Toe Game</h1>

      <div className="game-container">
        <div className="left">
          <Status
            winner={winner}
            xIsNext={xIsNext}
          />

          <Board
            squares={currentSquares}
            onClick={handleClick}
          />

          <button
            className="restart-btn"
            onClick={handleRestart}
          >
            Restart
          </button>
        </div>

        <History
          history={history}
          jumpTo={jumpTo}
        />
      </div>
    </div>
  );
}

export default App;