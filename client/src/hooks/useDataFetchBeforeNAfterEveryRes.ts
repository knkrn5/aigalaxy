/* import { useEffect } from "react";
import type { AiDebateContextType } from "../types";
import { getDebateTitle } from "../api/debateDataInDb";

type UseDataFetchOptions = Pick<
  AiDebateContextType,
  "isProResponding" | "isConResponding" | "debateTitle" | "setDebateTitle"
> & {
  debateId: string;
};

export function useDataFetchBeforeNAfterEveryRes({
  isProResponding,
  isConResponding,
  debateTitle,
  setDebateTitle,
  debateId,
}: UseDataFetchOptions) {
  useEffect(() => {

    const fetchDebateTitle = async () => {
      if (debateTitle || !debateId) return;

      try {
        const titleResult = await getDebateTitle(debateId);
        if (titleResult.success) {
          setDebateTitle(titleResult.message);
        }
      } catch (error) {
        console.error("Error fetching debate title:", error);
      }
    };

    fetchDebateTitle();
  }, [isProResponding, isConResponding, setDebateTitle, debateId, debateTitle]);

  return null;
}
 */