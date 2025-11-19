import { useState } from "react";
import { chatDirectRes } from "../utils/chatDirectRes";
import { addDebate } from "../utils/indexedDb";

export function useDebateTitle(debateId: string) {
  const [debateTitle, setDebateTitle] = useState<string>("Untitled");

  const validateAndSetTitle = async (userInput: string): Promise<string | null> => {
    if (debateTitle && debateTitle !== "Untitled") {
      return debateTitle;
    }

    try {
      const isDebateable = await chatDirectRes(
        userInput,
        "isDebatable",
        "qwen/qwen3-coder-480b-a35b-instruct"
      );

      if (!isDebateable) {
        console.log("Topic is not debateable");
        return null;
      }

      const title = await chatDirectRes(
        userInput,
        "titleGenerator",
        "qwen/qwen3-coder-480b-a35b-instruct"
      );

      setDebateTitle(title);
      await addDebate(debateId, title);
      return title;
    } catch (error) {
      console.error("Error validating debate title:", error);
      return null;
    }
  };

  return { debateTitle, setDebateTitle, validateAndSetTitle };
}

