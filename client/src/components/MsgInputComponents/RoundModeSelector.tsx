import { IoChatbubbleSharp, IoChatbubbles } from "react-icons/io5";
import { TiMessageTyping } from "react-icons/ti";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { setRoundMode } from "../../stores/slices/debateSlice";
import type { RoundModeType } from "../../types";
import { useEffect } from "react";

const roundModes = [
  { title: "One-by-one", icon: IoChatbubbleSharp, roundMode: "oneByOne" as RoundModeType },
  { title: "In round", icon: IoChatbubbles, roundMode: "inRound" as RoundModeType },
  { title: "With User Input", icon: TiMessageTyping, roundMode: "withUser" as RoundModeType },
];

export default function RoundTypeSelector() {
  const dispatch = useAppDispatch();

  const { roundMode: selectedRoundMode } = useAppSelector((state) => state.debate);

  return (
    <div className="p-0.5 flex justify-center items-center bg-primary rounded-2xl">
      {roundModes.map(({ title, icon: Icon, roundMode }) => (
        <button
          key={title}
          type="button"
          title={title}
          className={`bg-primary border border-secondary rounded-lg cursor-pointer ${
            selectedRoundMode === roundMode ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => dispatch(setRoundMode(roundMode))}
        >
          <Icon size={24} className="p-1 text-primary hover:scale-105" />
        </button>
      ))}
    </div>
  );
}
