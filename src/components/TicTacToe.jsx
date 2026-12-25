import circleIcon from "../assets/circle.png";
import crossIcon from "../assets/cross.png";
import { useRef, useState } from "react";

let dados = ["", "", "", "", "", "", "", "", ""];

const TicTacToe = () => {
  let [count, setCount] = useState(0);
  let [lock, setLock] = useState(false);
  let titleRef = useRef(null);
  let box1 = useRef(null);
  let box2 = useRef(null);
  let box3 = useRef(null);
  let box4 = useRef(null);
  let box5 = useRef(null);
  let box6 = useRef(null);
  let box7 = useRef(null);
  let box8 = useRef(null);
  let box9 = useRef(null);

  let boxArray = [box1, box2, box3, box4, box5, box6, box7, box8, box9];

  const alternar = (e, num) => {
    if (lock) {
      return 0;
    }
    if (count % 2 === 0) {
      e.target.innerHTML = `<img src='${crossIcon}' class='m-[15px]' />`;
      dados[num] = "x";
      setCount(++count);
    } else {
      e.target.innerHTML = `<img src='${circleIcon}' class='m-[15px]' />`;
      dados[num] = "o";
      setCount(++count);
    }
    checkWin();
  };

  const checkWin = () => {
    if (dados[0] === dados[1] && dados[1] === dados[2] && dados[2] !== "") {
      won(dados[2]);
    } else if (
      dados[3] === dados[4] &&
      dados[4] === dados[5] &&
      dados[5] !== ""
    ) {
      won(dados[5]);
    } else if (
      dados[6] === dados[7] &&
      dados[7] === dados[8] &&
      dados[8] !== ""
    ) {
      won(dados[8]);
    } else if (
      dados[0] === dados[3] &&
      dados[3] === dados[6] &&
      dados[6] !== ""
    ) {
      won(dados[6]);
    } else if (
      dados[1] === dados[4] &&
      dados[4] === dados[7] &&
      dados[7] !== ""
    ) {
      won(dados[7]);
    } else if (
      dados[2] === dados[5] &&
      dados[5] === dados[8] &&
      dados[8] !== ""
    ) {
      won(dados[8]);
    } else if (
      dados[0] === dados[4] &&
      dados[4] === dados[8] &&
      dados[8] !== ""
    ) {
      won(dados[8]);
    } else if (
      dados[0] === dados[1] &&
      dados[1] === dados[2] &&
      dados[2] !== ""
    ) {
      won(dados[2]);
    } else if (
      dados[2] === dados[4] &&
      dados[4] === dados[6] &&
      dados[6] !== ""
    ) {
      won(dados[6]);
    }
  };

  const won = (winner) => {
    setLock(true);
    if (winner === "x") {
      titleRef.current.innerHTML = `Parabéns: <img src=${crossIcon} class='p-[15px] h-[80px]' /> Venceu!`;
    } else {
      titleRef.current.innerHTML = `Parabéns: <img src=${circleIcon} class='p-[15px] h-[80px]' /> Venceu!`;
    }
  };
  const reset = () => {
    setLock(false);
    dados = ["", "", "", "", "", "", "", "", ""];
    titleRef.current.innerHTML = "Tic-Tac-Toe Game";
    boxArray.map((e) => {
      e.current.innerHTML = "";
    });
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1
        className="mt-[20px] text-white text-[36px] flex justify-center items-center"
        ref={titleRef}
      >
        Tic-Tac-Toe Game
      </h1>

      <div className="h-[360px] w-[360px] flex justify-center items-center">
        <div className="row1">
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer boxes"
            ref={box1}
            onClick={(e) => alternar(e, 0)}
          ></div>
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box2}
            onClick={(e) => alternar(e, 1)}
          ></div>
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box3}
            onClick={(e) => alternar(e, 2)}
          ></div>
        </div>

        <div className="row2">
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box4}
            onClick={(e) => alternar(e, 3)}
          ></div>
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box5}
            onClick={(e) => alternar(e, 4)}
          ></div>
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box6}
            onClick={(e) => alternar(e, 5)}
          ></div>
        </div>

        <div className="row3">
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box7}
            onClick={(e) => alternar(e, 6)}
          ></div>
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box8}
            onClick={(e) => alternar(e, 7)}
          ></div>
          <div
            className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"
            ref={box9}
            onClick={(e) => alternar(e, 8)}
          ></div>
        </div>
      </div>

      <button
        className="w-[150px] h-[55px] border-none outline-none cursor-pointer rounded-full bg-[#1f3540] text-[20px] text-[#26ffcb] mt-[20px] mb-[30px]"
        onClick={() => {
          reset();
        }}
      >
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
