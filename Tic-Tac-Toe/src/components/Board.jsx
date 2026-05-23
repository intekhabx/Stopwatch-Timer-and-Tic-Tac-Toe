import React, { useState } from "react";

const Board = ({ state, setState }) => {
  const [turn, setTurn] = useState("x");
  const [winner, setWinner] = useState(null);

  const winPattern = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [0, 4, 8],
  ];

  const checkWinner = (board) => {
    for (const [a, b, c] of winPattern) {
      if (board[a] && board[a] === board[b] && board[b] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (state[index] !== "" || winner) return;

    const newState = [...state];
    newState[index] = turn;

    const result = checkWinner(newState);

    setState(newState);
    setWinner(result);

    if (!result) setTurn(turn === "x" ? "o" : "x");
  };

  const handleReset = () => {
    setState(Array(9).fill(""));
    setTurn("x");
    setWinner(null);
  };

  const isDraw = !winner && state.every((cell) => cell !== "");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gray-950 text-white px-4">

      {/* Background Glow */}
      {/* <div className="absolute w-[500px] h-[500px] bg-pink-500/20 blur-3xl rounded-full top-10 left-10 animate-pulse" />
      <div className="absolute w-[500px] h-[500px] bg-cyan-500/20 blur-3xl rounded-full bottom-10 right-10 animate-pulse" /> */}

      {/* Title */}
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-widest mb-6 text-transparent bg-clip-text bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 drop-shadow-lg">
        TIC TAC TOE
      </h1>

      {/* Status Card */}
      <div className="mb-8 px-8 py-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-xl transition-all duration-300">
        {winner ? (
          <h2 className="text-2xl font-bold text-green-400 animate-pulse">
            🎉 Winner: {winner.toUpperCase()}
          </h2>
        ) : isDraw ? (
          <h2 className="text-2xl font-bold text-yellow-300 animate-pulse">
            🤝 Match Draw
          </h2>
        ) : (
          <p className="text-lg">
            Turn:{" "}
            <span className="font-bold text-cyan-300 text-xl">
              {turn.toUpperCase()}
            </span>
          </p>
        )}
      </div>

      {/* Board */}
      <div className="grid grid-cols-3 gap-5 p-6 rounded-3xl bg-white/5 backdrop-blur-2xl border border-white/10 shadow-2xl animate-fadeIn">
        {state.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleClick(idx)}
            disabled={cell !== "" || winner}
            className={`
              h-24 w-24 md:h-28 md:w-28 rounded-2xl
              flex items-center justify-center
              text-4xl font-extrabold
              transition-all duration-200 ease-out
              border border-white/10
              bg-white/10 hover:bg-white/20
              hover:shadow-cyan-500/30 hover:shadow-xl
              active:scale-90
              ${cell === "x" ? "text-cyan-400 drop-shadow" : ""}
              ${cell === "o" ? "text-pink-400 drop-shadow" : ""}
              ${cell ? "scale-100" : "hover:scale-105"}
              disabled:cursor-not-allowed
            `}
          >
            {cell}
          </button>
        ))}
      </div>

      {/* Reset Button */}
      <button
        onClick={handleReset}
        className="mt-10 px-8 py-3 rounded-full font-semibold text-white
        bg-gradient-to-r from-pink-500 via-purple-500 to-cyan-500
        shadow-lg hover:shadow-pink-500/30
        hover:scale-105 active:scale-95
        transition-all duration-300"
      >
        Reset Game
      </button>
    </div>
  );
};

export default Board;