import { useState } from "react";
import { nonStreamRes } from "../api/nonStreamRes";
import toast from "react-hot-toast";
import { useAppSelector } from "../stores/storeHook";
import { v4 as uuidv4 } from "uuid";
import { useParams } from "react-router";

export function useDebateTitle() {
  const [debateTitle, setDebateTitle] = useState<string>("");
  // const [debateId, setDebateId] = useState<string | null>(null)

  let { debateId } = useParams<{ debateId: string }>();
  if (!debateId) {
    debateId = uuidv4();
  }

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
      const checkDebateTitleRes = await nonStreamRes(userInput, "checkDebateTitle", evaluatorModel, debateId);

      if (checkDebateTitleRes.trim() === "false") {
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

      setDebateTitle(checkDebateTitleRes);
      // setDebateId(uuidv4());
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

  return { debateTitle, debateId, setDebateTitle, validateDebateTopic };
}
