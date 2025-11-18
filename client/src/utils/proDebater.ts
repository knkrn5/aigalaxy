import type { Dispatch, RefObject, SetStateAction } from "react";
import { saveMessages } from "./indexedDb";
import type { Models, Message } from "../types";

interface DebateRequestProps {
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

// const API_URL = import.meta.env.VITE_API_URL

export async function proDebater({ API_URL, proDebaterModel, debateHistory, debateId, debateTitle, setIsProResponding, setCurrentProMsg, setMessages, abortControllerRef }: DebateRequestProps): Promise<Message[]> {

    setIsProResponding(true);

    let baseHistory: Message[] = [...debateHistory];

    const controller = new AbortController();
    abortControllerRef.current = controller;
    let fullResponse = "";

    try {
        const response = await fetch(`${API_URL}/aichats/aidebate-res-manu`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                topic: debateTitle,
                model: proDebaterModel,
                chat_history: debateHistory,
                persona: "proDebater",
            }),
            signal: controller.signal,
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const reader = response.body?.getReader();
        const decoder = new TextDecoder("utf-8");

        async function readStream(): Promise<Message[]> {
            if (!reader) {
                setIsProResponding(false);
                setCurrentProMsg("");
                return baseHistory;
            }

            while (!controller.signal.aborted) {
                const { done, value } = await reader.read();
                if (done) break;
                const chunk = decoder.decode(value);
                const lines = chunk.split("/n");
                for (const line of lines) {
                    if (line.startsWith("data: ")) {
                        const message = line.replace(/^data: /, "");

                        // Check for special messages
                        // if (message.startsWith("[ERROR:")) {
                        //   console.error("Stream error:", message);
                        //   do something here
                        //   continue;
                        // }

                        fullResponse += message;
                        setCurrentProMsg(fullResponse);
                    }
                }
            }

            if (fullResponse.trim() && !controller.signal.aborted) {
                const userMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: "user",
                    content: fullResponse.trim(),
                    timestamp: new Date(),
                };

                baseHistory = [...baseHistory, userMessage];
                setMessages((prev) => [...prev, userMessage]);
                await saveMessages(debateId, userMessage);
            }

            return baseHistory;
        }

        const updatedHistory = await readStream();
        return updatedHistory;
    } catch (error) {
        const err = error as Error;
        console.log(err.name);
        if (err.name === "AbortError") {
            console.log("Fetch aborted in user response");

            if (fullResponse.trim()) {
                const userMessage: Message = {
                    id: (Date.now() + 1).toString(),
                    role: "user",
                    content: fullResponse.trim(),
                    timestamp: new Date(),
                };

                baseHistory = [...baseHistory, userMessage];

                setMessages((prev) => [...prev, userMessage]);
                await saveMessages(debateId, userMessage);
            }

        } else {
            console.error("Error fetching AI response:", err);
        }

        return baseHistory;
    } finally {
        setIsProResponding(false);
        setCurrentProMsg("");
        abortControllerRef.current = null;
    }
}