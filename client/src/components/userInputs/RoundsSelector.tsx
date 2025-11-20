import { useState } from "react";
import { FaCaretUp } from "react-icons/fa";
import { useAppDispatch, useAppSelector } from "../../stores/hook";
import { setMaxRounds } from "../../stores/slices/debateSlice";

export default function RoundsSelector() {
  const { maxRounds } = useAppSelector((state) => state.debate);
  const dispatch = useAppDispatch();
  const [showRounds, setShowRounds] = useState<boolean>(false);

  return (
    <div className="[grid-area:2/2/3/3] relative flex justify-center items-center">
      <button
        type="button"
        title="select rounds"
        className="flex flex-row justify-center items-center text-primary bg-primary font-bold px-2 py-1 rounded-full cursor-pointer"
        onClick={() => setShowRounds(!showRounds)}
      >
        {maxRounds}
        <FaCaretUp
          size={20}
          className={`${showRounds && "rotate-180"} transform duration-200`}
        />
      </button>
      <div
        className={`absolute bottom-full flex flex-col ${
          showRounds ? "scale-100" : "scale-0"
        } origin-bottom transition-transform duration-200`}
      >
        {[1, 2, 3].map((round) => (
          <button
            key={round}
            type="button"
            onClick={() => {
              dispatch(setMaxRounds(round as 1 | 2 | 3));
              setShowRounds(false);
            }}
            className={`${
              maxRounds === round
                ? "bg-secondary"
                : "bg-primary text-gray-700 hover:bg-gray-400"
            } px-3 py-1 rounded-full cursor-pointer`}
            title={`Set Max Rounds to ${round}`}
          >
            {round}
          </button>
        ))}
      </div>
    </div>
  );
}

