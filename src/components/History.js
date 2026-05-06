import React from "react";

function History({ history, jumpTo }) {
  return (
    <div className="history">
      <h3>History</h3>

      {history.map((step, move) => (
        <button
          key={move}
          onClick={() => jumpTo(move)}
        >
          {move === 0
            ? "Go to game start"
            : `Go to move #${move}`}
        </button>
      ))}
    </div>
  );
}

export default History;