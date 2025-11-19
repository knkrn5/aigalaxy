/* import React from "react";

export default function CustomSelector(buttonName, arrData) {
  return (
    <div className="relative flex justify-center items-center">
      <button
        className="flex justify-center items-center px-3 py-1 rounded-lg bg-blue-500 text-white"
        onClick={() => setShowRounds(!showRounds)}
      >
        {buttonName}
      </button>
      <div
        className={`absolute bottom-full flex flex-col ${
          showRounds ? "block" : "hidden"
        }`}
      >
        {arrData.map((round) => (
          <button
            key={round}
            type="button"
            onClick={() => {
              dispatch(setMaxRounds(round));
              setShowRounds(false);
            }}
            className={` ${
              maxRounds === round
                ? "bg-blue-500 text-white"
                : "bg-gray-300 text-gray-700 hover-bg-gray-400"
            }  px-3 py-1 rounded-full  cursor-pointer`}
            title={`Set Max Rounds to ${round}`}
          >
            {round}
          </button>
        ))}
      </div>
    </div>
  );
}
 */