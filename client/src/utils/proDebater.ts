import type { Dispatch, RefObject, SetStateAction } from "react";
import type { Models, Message } from "../types";
import { debater } from "./debater";

interface ProDebaterProps {
  API_URL: string;
  proDebaterModel: Models;
  debateHistory: Message[];
  debateId: string;
  debateTitle: string;
  setIsProResponding: Dispatch<SetStateAction<boolean>>;
  setCurrentProMsg: Dispatch<SetStateAction<string>>;
  setMessages: Dispatch<SetStateAction<Message[]>>;
  abortControllerRef: RefObject<AbortController | null>;
}

export async function proDebater(props: ProDebaterProps): Promise<Message[]> {
  return debater({
    ...props,
    model: props.proDebaterModel,
    // model: "qwen/qwen3-coder-480b-a35b-instructs",
    persona: "proDebater",
    setIsResponding: props.setIsProResponding,
    setCurrentMsg: props.setCurrentProMsg,
  });
}
