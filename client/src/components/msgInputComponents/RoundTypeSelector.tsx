import { IoChatbubbleSharp, IoChatbubbles } from "react-icons/io5";
import { TiMessageTyping } from "react-icons/ti";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { setRoundType } from "../../stores/slices/debateSlice";
import type { RoundType } from "../../types";
import { useEffect } from "react";

const toolButtons = [
  { title: "One-by-one", icon: IoChatbubbleSharp, roundType: "one" as RoundType },
  { title: "In round", icon: IoChatbubbles, roundType: "inRound" as RoundType },
  { title: "With User Input", icon: TiMessageTyping, roundType: "withUserInput" as RoundType },
];

export default function RoundTypeSelector() {
  const dispatch = useAppDispatch();

  const { roundType: selectedRoundType } = useAppSelector((state) => state.debate);

  return (
    <div className="p-0.5 flex justify-center items-center bg-primary rounded-2xl">
      {toolButtons.map(({ title, icon: Icon, roundType }) => (
        <button
          key={title}
          type="button"
          title={title}
          className={`bg-primary border border-secondary rounded-lg cursor-pointer ${
            selectedRoundType === roundType ? "ring-2 ring-primary" : ""
          }`}
          onClick={() => dispatch(setRoundType(roundType))}
        >
          <Icon size={24} className="p-1 text-primary hover:scale-105" />
        </button>
      ))}
    </div>
  );
}
