/* export async function conDebater({...}: DebateRequestProps) {
  setIsConResponding(true);
  const controller = new AbortController();
  abortControllerRef.current = controller;

  try {
    const response = await fetch(`${API_URL}/aichats/aidebate-res-manu`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        topic: debateTitle,
        model: "meta/llama-3.3-70b-instruct",
        chat_history: messages,
        persona: "conDebater",
      }),
      signal: controller.signal,
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);

    const reader = response.body?.getReader();
    const decoder = new TextDecoder("utf-8");
    let baseHistory: Message[] = [];
    let fullResponse = "";

    if (!reader) return messages;

    while (!controller.signal.aborted) {
      const { done, value } = await reader.read();
      if (done) break;
      const chunk = decoder.decode(value);
      const lines = chunk.split("/n");
      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const msg = line.replace(/^data: /, "");
          fullResponse += msg;
          setCurrentConMsg(fullResponse);
        }
      }
    }

    if (fullResponse.trim() && !controller.signal.aborted) {
      const assistantMessage: Message = {
        id: Date.now().toString(),
        role: "assistant",
        content: fullResponse.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => {
        baseHistory = [...prev, assistantMessage];
        return baseHistory;
      });
      await saveMessages(debateId, { messages: baseHistory, debateTitle, chatId: debateId });
      return baseHistory; // ✅ returned directly
    }

    return messages;
  } catch (error) {
    console.error("Error:", error);
    return messages;
  } finally {
    setIsConResponding(false);
    setCurrentConMsg("");
    abortControllerRef.current = null;
  }
}
 */