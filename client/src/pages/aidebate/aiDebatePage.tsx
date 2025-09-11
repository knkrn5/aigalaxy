import { useEffect, useState, useRef } from "react";
import { FaUser, FaRobot } from "react-icons/fa";
import ReactMarkdown from "react-markdown";
import TypingIndicator from "./TypingIndicator";
import ChatInput from "./ChatInput";

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

export default function AiDebatePage() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isFetching, setIsFetching] = useState<boolean>(false);
  const [inputValue, setInputValue] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>(
    "google/gemma-3-1b-it"
  );
  const [currentAssistantMessage, setCurrentAssistantMessage] =
    useState<string>("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, currentAssistantMessage]);

  const handleGetAIResponse = (userInput: string) => {
    if (!userInput.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: userInput.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsFetching(true);
    // setCurrentAssistantMessage("");

    /* fetch(`${BACKEND_URL}/aichats/aichat-res-direct`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        question: inputValue,
        model: selectedModel,
        history: messages,
      }),
    })
      .then((response) => response.text())
      .then((data) => {
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: data.trim(),
          timestamp: new Date(),
        };
        setMessages((prev) => [...prev, assistantMessage]);

        // console.log(data);
      })
      .finally(() => setIsFetching(false)); */

    fetch(`${BACKEND_URL}/aichats/aichat-res-manu`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ question: userInput, model: selectedModel }),
    })
      .then((response) => {
        const reader = response.body?.getReader();
        const decoder = new TextDecoder("utf-8");

        let fullResponse = "";

        function readStream() {
          reader?.read().then(({ value, done }) => {
            if (done) {
              // Finalize the assistant message
              if (fullResponse.trim()) {
                console.log("checking if this is getting executed");
                const assistantMessage: Message = {
                  id: (Date.now() + 1).toString(),
                  role: "assistant",
                  content: fullResponse.trim(),
                  timestamp: new Date(),
                };
                setMessages((prev) => [...prev, assistantMessage]);
              }
              // setCurrentAssistantMessage("");
              setIsFetching(false);
              return;
            }

            const chunk = decoder.decode(value);
            const lines = chunk.split("/n");

            // setMessages((prev) => [
            //   ...prev,
            //   {
            //     id: Date.now().toString(),
            //     role: "assistant",
            //     content: "",
            //     timestamp: new Date(),
            //   },
            // ]);

            for (const line of lines) {
              if (line.startsWith("data: ")) {
                const message = line.replace(/^data: /, "");
                fullResponse += message;

                // messages[messages.length - 1].content += message;
                setCurrentAssistantMessage((prev) => prev + message);
              }
            }

            readStream();
          });
        }
        readStream();
      })
      .catch((error) => {
        console.error("Error fetching AI response:", error);
        setIsFetching(false);
        setCurrentAssistantMessage("");
      })
      .finally(() => {
        setCurrentAssistantMessage("");
      });
  };

  // useEffect(() => {
  //   console.log(messages);
  //   console.log(currentAssistantMessage);
  // }, [currentAssistantMessage, messages]);

  return (
    <div className=" flex flex-col h-full bg-gradient-to-r from-slate-900 via-slate-800 to-gray-900">
      {/* Model Selection */}
      <div className="flex gap-2">
        {[
          "qwen/qwq-32b",
          "nvidia/llama-3.1-nemotron-70b-instruct",
          "google/gemma-3-1b-it",
          "openai/gpt-oss-20b",
          "sarvamai/sarvam-m",
        ].map((model) => (
          <button
            title={`Select Model ${model}`}
            key={model}
            onClick={() => setSelectedModel(model)}
            className={`flex flex-col items-center justify-center bg-gradient-to-b from-blue-800 to-purple-900 rounded-lg p-2 cursor-pointer ${
              selectedModel === model &&
              "bg-gradient-to-b from-orange-800 to-yellow-500"
            }`}
          >
            <span className={`model-label`}>{model}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Area */}
      <div className="overflow-y-auto p-4 space-y-4">
        {messages.length === 0 ? (
          <div className="welcome-message text-center py-12">
            <div className="text-6xl mb-4">🌌</div>
            <h2 className="text-2xl font-bold text-white mb-4">
              Welcome to AI Galaxy Chat
            </h2>
            <p className="text-gray-400 max-w-md mx-auto">
              Start a conversation with advanced AI models. Ask questions,
              explore ideas, or engage in thoughtful discussions across the
              cosmos of artificial intelligence.
            </p>
          </div>
        ) : (
          <>
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${
                  message.role === "user" ? "justify-end" : "justify-start"
                } mb-4`}
              >
                <div
                  className={`flex items-start gap-3 max-w-[80%] ${
                    message.role === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Avatar */}
                  <div
                    className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
                      message.role === "user"
                        ? "bg-gradient-to-br from-blue-500 to-purple-600"
                        : "bg-gradient-to-br from-purple-500 to-pink-600"
                    }`}
                  >
                    {message.role === "user" ? (
                      <FaUser className="w-5 h-5 text-white" />
                    ) : (
                      <FaRobot className="w-5 h-5 text-white" />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`rounded-2xl px-4 py-3 ${
                      message.role === "user"
                        ? "bg-gradient-to-br from-blue-600 to-purple-700 text-white"
                        : "bg-gradient-to-br from-gray-700 to-gray-800 text-gray-100"
                    }`}
                  >
                    {message.role === "user" ? (
                      <p className="text-sm leading-relaxed">
                        {message.content}
                      </p>
                    ) : (
                      <div className="prose prose-invert prose-sm max-w-none">
                        <ReactMarkdown>{message.content}</ReactMarkdown>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Current streaming message */}
            {isFetching && currentAssistantMessage && (
              <div className="space-x-2">
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-gradient-to-br from-purple-500 to-pink-600">
                  <FaRobot className="w-5 h-5" />
                </div>
                <div className="prose prose-invert p-2 rounded-lg bg-gradient-to-br from-gray-700 to-gray-800 text-gray-100 max-w-[80%]">
                  <ReactMarkdown>{currentAssistantMessage}</ReactMarkdown>
                </div>
              </div>
            )}

            {/* Ai response Loading Animation */}
            {isFetching && !currentAssistantMessage && <TypingIndicator />}
          </>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className=" p-4 border-t border-purple-500/20 bg-gradient-to-r from-purple-900/20 to-blue-900/20 backdrop-blur-xl">
        <ChatInput
          inputValue={inputValue}
          setInputValue={setInputValue}
          isFetching={isFetching}
          handleGetAIResponse={handleGetAIResponse}
        />
      </div>
    </div>
  );
}
