import { useState } from "react";
import { nonStreamRes } from "../api/nonStreamRes";
import { addDebate } from "../utils/indexedDb";
import toast from "react-hot-toast";
import { useAppSelector } from "../stores/storeHook";
import { saveDebateTitle } from "../api/debateDataInDb";

export function useDebateTitle(debateId: string) {
  const [debateTitle, setDebateTitle] = useState<string>("");

  const { evaluatorModel } = useAppSelector((state) => state.debate);

  const validateDebateTopic = async (userInput: string): Promise<boolean> => {
    /* if (debateTitle && debateTitle !== "Untitled") {
      return debateTitle;
    } */

    const toastId = toast.loading("Validating debate Topic", {
      position: "bottom-center",
      className: "bg-red-500",
    });

    try {
      const isDebateable = await nonStreamRes(userInput, "isDebatable", evaluatorModel);

      if (isDebateable.trim() === "false") {
        toast.error("Topic is not debateable", {
          id: toastId,
        });
        return false;
      }

      toast.success("Topic is debateable", {
        id: toastId,
      });

      // const title = await nonStreamRes(userInput, "titleGenerator", evaluatorModel);
      // setDebateTitle(title);
      // await saveDebateTitle(debateId, title);
      // return title;

      // setDebateTitle("untitled");
      return true;
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : "Unknown error in validating debate title";

      toast.error(errMsg, {
        id: toastId,
        duration: 4000,
      });

      return false;
    }
  };

  return { debateTitle, setDebateTitle, validateDebateTopic };
}
