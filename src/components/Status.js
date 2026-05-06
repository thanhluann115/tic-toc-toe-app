import React from "react";

function Status({ winner, xIsNext }) {
  return (
    <div className="status">
      {winner ? (
        <h2>Winner is: {winner}</h2>
      ) : (
        <h3>
          Next player is: {xIsNext ? "X" : "O"}
        </h3>
      )}
    </div>
  );
}

export default Status;