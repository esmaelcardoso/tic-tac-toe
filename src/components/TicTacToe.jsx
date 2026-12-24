import circleIcon from "../assets/circle.png";
import crossIcon from "../assets/cross.png";

const TicTacToe = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="mt-[20px] text-white text-[36px] flex justify-center items-center">
        Tic-Tac-Toe Game
      </h1>

      <div className="h-[360px] w-[360px] flex justify-center items-center">
        <div className="row1">
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
        </div>

        <div className="row1">
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
        </div>

        <div className="row1">
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
          <div className="flex h-[110px] w-[110px] bg-[#1f3540] border-4 border-[#0f1b21] rounded-xl cursor-pointer"></div>
        </div>
      </div>

      <button className="w-[150px] h-[55px] border-none outline-none cursor-pointer rounded-full bg-[#1f3540] text-[20px] text-[#26ffcb] mt-[20px] mb-[30px]">
        Reset
      </button>
    </div>
  );
};

export default TicTacToe;
