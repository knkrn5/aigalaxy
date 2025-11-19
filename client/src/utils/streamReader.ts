import type { Dispatch, SetStateAction } from "react";

interface StreamReaderOptions {
  reader: ReadableStreamDefaultReader<Uint8Array>;
  decoder: TextDecoder;
  controller: AbortController;
  onChunk: (chunk: string) => void;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
  setCurrentMessage: Dispatch<SetStateAction<string>>;
}

export async function readStream({
  reader,
  decoder,
  controller,
  onChunk,
  setIsLoading,
  setCurrentMessage,
}: StreamReaderOptions): Promise<string> {
  let fullResponse = "";

  try {
    // Continue reading until done or aborted
    while (true) {
      // Check if aborted before reading
      if (controller.signal.aborted) {
        break;
      }

      const { done, value } = await reader.read();

      if (done) break;

      const chunk = decoder.decode(value, { stream: true });
      const lines = chunk.split("/n");

      for (const line of lines) {
        if (line.startsWith("data: ")) {
          const message = line.replace(/^data: /, "");
          fullResponse += message;
          setCurrentMessage(fullResponse);
          onChunk(message);
        }
      }
    }
  } catch (error) {
    const err = error as Error;
    if (err.name === "AbortError") {
      // When aborted, we still want to return the accumulated response
      // The fullResponse should already contain all chunks processed so far
      console.log("Stream reading aborted, returning accumulated response");
    } else {
      console.error("Error reading stream:", err);
    }
  } finally {
    setIsLoading(false);
    // Don't clear the message here - let the caller decide when to clear it
    // This ensures the partial message is available when stream is aborted
  }

  // Always return the accumulated response, even if aborted
  return fullResponse;
}

