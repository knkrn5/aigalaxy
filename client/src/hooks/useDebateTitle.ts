import { useState } from "react";
import { chatDirectRes } from "../utils/chatDirectRes";
import { addDebate } from "../utils/indexedDb";
import toast from 'react-hot-toast';


export function useDebateTitle(debateId: string) {
  const [debateTitle, setDebateTitle] = useState<string>("Untitled");

  const validateAndSetTitle = async (userInput: string): Promise<string | null> => {
    if (debateTitle && debateTitle !== "Untitled") {
      return debateTitle;
    }

    const toastId = toast.loading("Validating debate Topic", {
      position: 'bottom-center',
      className: 'bg-red-500',
    });

    try {
      const isDebateable = await chatDirectRes(
        userInput,
        "isDebatable",
        "qwen/qwen3-coder-480b-a35b-instruct"
      );

      if (!isDebateable) {
        toast.error("Topic is not debateable", {
          id: toastId,
        });
        return null;
      }

      toast.success("Topic is debateable", {
        id: toastId,
      });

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
      toast.error("Error validating debate Topic", { id: toastId });
      return null;
    }
  };

  return { debateTitle, setDebateTitle, validateAndSetTitle };
}

