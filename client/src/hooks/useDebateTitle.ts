import { useState } from "react";
import { nonStreamRes } from "../utils/nonStreamRes";
import { addDebate } from "../utils/indexedDb";
import toast from "react-hot-toast";
import { useAppSelector } from "../stores/hook";
import { saveDebateTitle } from "../utils/saveDebateInDb";


export function useDebateTitle(debateId: string) {
  const [debateTitle, setDebateTitle] = useState<string>("Untitled");

  const { nonStreamResModel } = useAppSelector((state) => state.debate);

  const validateAndSetTitle = async (userInput: string): Promise<string | null> => {
    if (debateTitle && debateTitle !== "Untitled") {
      return debateTitle;
    }

    const toastId = toast.loading("Validating debate Topic", {
      position: "bottom-center",
      className: "bg-red-500",
    });

    try {
      const isDebateable = await nonStreamRes(userInput, "isDebatable", nonStreamResModel);

      if (isDebateable.trim() === "false") {
        toast.error("Topic is not debateable", {
          id: toastId,
        });
        return null;
      }

      toast.success("Topic is debateable", {
        id: toastId,
      });

      const title = await nonStreamRes(userInput, "titleGenerator", nonStreamResModel);

      setDebateTitle(title);
      // await addDebate(debateId, title);
      await saveDebateTitle(debateId, title);
      return title;
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : "Unknown error in validating debate title";

      toast.error(errMsg, {
        id: toastId,
        duration: 4000,
      });

      return null;
    }
  };

  return { debateTitle, setDebateTitle, validateAndSetTitle };
}
