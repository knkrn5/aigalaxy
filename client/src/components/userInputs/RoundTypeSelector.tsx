import { useState } from "react";
import { IoChatbubbleSharp, IoChatbubbles } from "react-icons/io5";
import { TiMessageTyping } from "react-icons/ti";

const toolButtons = [
  { title: "One-by-one", icon: IoChatbubbleSharp, roundType: "one" },
  { title: "In round", icon: IoChatbubbles, roundType: "inRound" },
  { title: "With User Input", icon: TiMessageTyping, roundType: "withUserInput" },
];

export default function RoundTypeSelector() {


  const [selectedRoundType, setSelectedRoundType] = useState(toolButtons[0].roundType);

  return (
    <div className="p-0.5 flex justify-center items-center bg-primary rounded-2xl">
      {toolButtons.map(({ title, icon: Icon, roundType }) => (
        <button
          key={title}
          type="button"
          title={title}
          className={`bg-primary border border-secondary rounded-lg cursor-pointer ${selectedRoundType === roundType ? "ring-2 ring-offset-2 ring-primary" : ""
            }`}
          onClick={() => setSelectedRoundType(roundType)}
        >
          <Icon size={24} className="p-1 text-primary hover:scale-105" />
        </button>
      ))}
    </div>
  );
}
