import type { Dispatch, SetStateAction } from "react";

interface StreamReaderOptions {
  // reader: ReadableStreamDefaultReader<Uint8Array>;
  // decoder: TextDecoder;
  res: Response;
  controller: AbortController;
  onChunk: (chunk: { type: "reasoning" | "content"; value: string }) => void;
  // setIsLoading: Dispatch<SetStateAction<boolean>>;
}

export async function readStream({
  // reader,
  // decoder,
  res,
  controller,
  onChunk,
  // setIsLoading,
}: StreamReaderOptions): Promise<void> {
  try {
    // Continue reading until done or aborted
    // while (true) {
    // Check if aborted before reading
    /*  if (controller.signal.aborted) {
        break;
      } */

    /*  const { done, value } = await reader.read();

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
      } */

    for await (const chunk of res.body as any) {
      if (controller.signal.aborted) {
        break;
      }

      // console.log("chunk in client", chunk);

      const decodedChunk = new TextDecoder("utf-8").decode(chunk);
      const lines = decodedChunk.split("\n");

      /* for (const line of lines) {
        if (!line) continue;

        const match = /^(CONTENT|REASONING): (.*)$/.exec(line);
        if (!match) continue;

        const [, type, message] = match;

        if (message.includes("ERROR")) {
          console.log("found error", message);
          throw new Error(message);
        }

        onChunk({
          type: type.toLowerCase() as "reasoning" | "content",
          value: message,
        });
      } */

      // const lines = incomingData.split("\n");
      for (const line of lines) {
        if (line) {
          const chunk = JSON.parse(line);
          // console.log(chunk)
          onChunk(chunk);
        }
      }
      // }
    }
  } catch (error) {
    const err = error as Error;
    if (err.name === "AbortError") {
      throw err;
    }

    throw err;
  } finally {
    // setIsLoading(false);
  }
}
