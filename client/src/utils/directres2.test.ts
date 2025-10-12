import axios from "axios";
import type { Dispatch, SetStateAction, RefObject } from "react";
import type { Message } from "../pages/aiDebate/AiDebatePage"
import { saveMessages } from "./indexedDb";

interface DebateRequestProps {
    userInput: string;
    messages: Message[];
    debateId: string;
    debateTitle: string;
    setIsFetching: (fetching: boolean) => void;
    setCurrentAssistantMessage: (message: string) => void;
    setMessages: Dispatch<SetStateAction<Message[]>>;
    abortControllerRef: RefObject<AbortController | null>;
}

const API_URL = import.meta.env.VITE_API_URL

export async function debateRequest({ userInput, messages, debateId, debateTitle, setIsFetching, setCurrentAssistantMessage, setMessages, abortControllerRef }: DebateRequestProps) {

    // Add user message
    const userMessage: Message = {
        id: Date.now().toString(),
        role: "user",
        content: userInput.trim(),
        timestamp: new Date(),
    };

    let baseHistory = [...messages, userMessage];
    await saveMessages(debateId, {
        messages: baseHistory,
        debateTitle: debateTitle,
        chatId: debateId,
    });
    // setMessages([...messages, userMessage]);
    setMessages(baseHistory);
    setIsFetching(true);
    setCurrentAssistantMessage("");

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

                try {
                    while (true) {
                        // Check abort BEFORE reading
                        if (controller.signal.aborted) {
                            await reader.cancel(); // Cancel the reader
                            break;
                        }

                        const { done, value } = await reader.read();

                        // Check abort AFTER reading (in case aborted during read)
                        if (controller.signal.aborted) {
                            await reader.cancel();
                            break;
                        }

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

                    // Only save if has content in both cases
                    if (fullResponse.trim()) {
                        const assistantMessage: Message = {
                            id: (Date.now() + 1).toString(),
                            role: "assistant",
                            content: fullResponse.trim(),
                            timestamp: new Date(),
                        };
                        baseHistory = [...baseHistory, assistantMessage];
                        await saveMessages(debateId, {
                            messages: baseHistory,
                            debateTitle: debateTitle,
                            chatId: debateId
                        });
                        setMessages(baseHistory);
                    }
                } catch (error) {
                    // Handle abort or other errors
                    if (error instanceof Error && error.name === 'AbortError') {
                        console.log('Stream reading aborted');
                    } else {
                        throw error;
                    }
                } finally {
                    // Always cleanup
                    setIsFetching(false);
                    setCurrentAssistantMessage("");
                    abortControllerRef.current = null;
                }
            }

            return readStream();
        })
        .catch((error) => {
            console.error("Error:", error);
            setIsFetching(false);
            setCurrentAssistantMessage("");
            abortControllerRef.current = null;
        });


    const stopStreaming = async (abortControllerRef: DebateRequestProps["abortControllerRef"], currentAssistantMessage: string, setMessages: (messages: Message[]) => Message[], debateId: string, debateTitle: string) => {
        console.log("Stopping stream...");

        // Cancel the fetch request
        if (abortControllerRef.current) {
            abortControllerRef.current.abort();
        }

        // Save current partial response as a message
        if (currentAssistantMessage.trim()) {
            const assistantMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: currentAssistantMessage.trim(),
                timestamp: new Date(),
            };

            setMessages((prev) => {
                const updated = [...prev, assistantMessage];
                void saveMessages(debateId, {
                    messages: updated,
                    debateTitle: debateTitle,
                    chatId: debateId!,
                });
                return updated;
            });
        }
    };
}
