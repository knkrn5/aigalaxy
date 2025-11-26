import type { Dispatch, SetStateAction } from "react";

interface StreamReaderOptions {
  reader: ReadableStreamDefaultReader<Uint8Array>;
  decoder: TextDecoder;
  controller: AbortController;
  onChunk: (chunk: string) => void;
  setIsLoading: Dispatch<SetStateAction<boolean>>;
}

export async function readStream({
  reader,
  decoder,
  controller,
  onChunk,
  setIsLoading,
}: StreamReaderOptions): Promise<void> {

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

          if (message.includes("ERROR")) {
            console.log("found error", message)
            throw new Error(message);
          }
          // Returning chunk to the caller via this callback
          onChunk(message);
        }
      }
    }
  } catch (error) {
    const err = error as Error;
    if (err.name === "AbortError") {
      throw err;
    }

    throw err;

  } finally {
    setIsLoading(false);
  }
}

