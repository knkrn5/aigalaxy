import type { Dispatch, RefObject, SetStateAction } from "react";
import type { Models, Message } from "../types";
import { debater } from "./debater";

interface ConDebaterProps {
    API_URL: string;
    conDebaterModel: Models;
    debateHistory: Message[];
    debateId: string;
    debateTitle: string;
    setIsConResponding: Dispatch<SetStateAction<boolean>>;
    setCurrentConMsg: Dispatch<SetStateAction<string>>;
    setMessages: Dispatch<SetStateAction<Message[]>>;
    abortControllerRef: RefObject<AbortController | null>;
}

export async function conDebater(props: ConDebaterProps): Promise<Message[]> {
    return debater({
        ...props,
        model: props.conDebaterModel,
        persona: "conDebater",
        setIsResponding: props.setIsConResponding,
        setCurrentMsg: props.setCurrentConMsg,
    });
}
