import type { Message } from "../pages/aiDebate/AiDebatePage"
import { saveMessages } from "./indexedDb";

interface DebateRequestProps {
    userInput: string;
    messages: Message[];
    debateId: string;
    setIsFetching: (fetching: boolean) => void;
    setCurrentAssistantMessage: (message: string) => void;
    setMessages: (messages: Message[]) => Message[];
    abortControllerRef: React.RefObject<AbortController | null>;
}

const API_URL = import.meta.env.VITE_API_URL

export function debateRequest({ userInput, messages, debateId, setIsFetching, setCurrentAssistantMessage, setMessages, abortControllerRef }: DebateRequestProps) {

    const controller = new AbortController();
    abortControllerRef.current = controller;

    fetch(`${API_URL}/aichats/aichat-res-manu`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            question: userInput,
            model: "google/gemma-3-1b-it",
            chat_history: messages,
        }),
        signal: controller.signal,
    })
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const reader = response.body?.getReader();
            const decoder = new TextDecoder("utf-8");
            let fullResponse = "";

            async function readStream(): Promise<void> {
                if (!reader) {
                    setIsFetching(false);
                    setCurrentAssistantMessage("");
                    return;
                }
                while (!controller.signal.aborted) {
                    const { done, value } = await reader.read();
                    if (done) break;
                    const chunk = decoder.decode(value);
                    const lines = chunk.split("/n");
                    for (const line of lines) {
                        if (line.startsWith("data: ")) {
                            const message = line.replace(/^data: /, "");
                            fullResponse += message;
                            setCurrentAssistantMessage(fullResponse);
                        }
                    }
                }
                if (fullResponse.trim() && !controller.signal.aborted) {
                    const assistantMessage: Message = {
                        id: (Date.now() + 1).toString(),
                        role: "assistant",
                        content: fullResponse.trim(),
                        timestamp: new Date(),
                    };
                    const updatedMessages = [...messages, assistantMessage];
                    void saveMessages(debateId, updatedMessages);
                    setMessages(updatedMessages);
                }
                setIsFetching(false);
                setCurrentAssistantMessage("");
                abortControllerRef.current = null;
                return Promise.resolve();
            }

            readStream();
        })
        .catch((error) => {
            if (error.name === "AbortError") {
                console.log("Fetch aborted by user");
            } else {
                console.error("Error fetching AI response:", error);
            }
        })
        .finally(() => {
            setIsFetching(false);
            setCurrentAssistantMessage("");
            abortControllerRef.current = null;
        });
}