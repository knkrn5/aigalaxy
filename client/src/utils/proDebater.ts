import type { Dispatch, RefObject, SetStateAction } from "react";
import type { Models, Message, DebaterProps, CurrentMsgState } from "../types";
import { debater } from "./debater";

// interface ProDebaterProps {
//   SERVER_URL: string;
//   proDebaterModel: Models;
//   debateHistory: Message[];
//   debateId: string;
//   debateTitle: string;
//   setIsProResponding: Dispatch<SetStateAction<boolean>>;
//   setCurrentProMsg: Dispatch<SetStateAction<{ reasoning: string; content: string }>>;
//   setMessages: Dispatch<SetStateAction<Message[]>>;
//   abortControllerRef: RefObject<AbortController | null>;
// }

interface ProDebaterProps extends DebaterProps {
  proDebaterModel: Models;
  setIsProResponding: Dispatch<SetStateAction<boolean>>;
  setCurrentProMsg: Dispatch<SetStateAction<CurrentMsgState>>;
}

export async function proDebater(props: ProDebaterProps): Promise<Message[]> {
  return debater({
    ...props,
    llm: props.proDebaterModel,
    // model: "qwen/qwen3-coder-480b-a35b-instructs",
    persona: "proDebater",
    setIsResponding: props.setIsProResponding,
    setCurrentMsg: props.setCurrentProMsg,
  });
}
