import React, { useState } from "react";
import OX from "./OX";

function Board() {
  const [state, setsate] = useState(Array(9).fill(null));
  const [isO, setisO] = useState(true);

  const handlewala = (i) => {
    // Stop click if game already has a winner or the box is filled
    if (checkwinner() || state[i] !== null) return;

    const copystate = [...state];
    copystate[i] = isO ? "O" : "X";
    setsate(copystate);
    setisO(!isO);
  };

  const checkwinner = () => {
    const winpattern = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let winner of winpattern) {
      const [a, b, c] = winner;
      if (state[a] !== null && state[a] === state[b] && state[a] === state[c]) {
        return state[a];
      }
    }
    return false;
  };

  const iswinner = checkwinner();


  const isDraw = !iswinner && state.every((box) => box !== null);

  const reset = () => {
    setsate(Array(9).fill(null));
    setisO(true);
  };

  return (
    <div className="flex flex-col justify-center items-center h-screen font-serif">

      <h1 className="py-4 mb-3 text-2xl font-bold">
        {iswinner
          ? `${iswinner} won the game`:
          isDraw?
          `it's a drwa 🤝`
          : `Next Turn: ${isO ? "O" : "X"}`}
      </h1>

      {iswinner ||isDraw ? (
        <button
          onClick={reset}
          className="p-2 bg-green-700 rounded-lg text-white mt-3">  Reset Game </button>
      ) : (
        <>
          <div className="flex justify-evenly items-center cursor-pointer">
            <OX clicked={() => handlewala(0)} value={state[0]} />
            <OX clicked={() => handlewala(1)} value={state[1]} />
            <OX clicked={() => handlewala(2)} value={state[2]} />
          </div>
          <div className="flex justify-evenly items-center cursor-pointer">
            <OX clicked={() => handlewala(3)} value={state[3]} />
            <OX clicked={() => handlewala(4)} value={state[4]} />
            <OX clicked={() => handlewala(5)} value={state[5]} />
          </div>
          <div className="flex justify-evenly items-center cursor-pointer">
            <OX clicked={() => handlewala(6)} value={state[6]} />
            <OX clicked={() => handlewala(7)} value={state[7]} />
            <OX clicked={() => handlewala(8)} value={state[8]} />
          </div>
        </>
      )}
    </div>
  );
}

export default Board;
