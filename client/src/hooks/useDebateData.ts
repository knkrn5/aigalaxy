import { useEffect, useState } from "react";
import { getAllDebates, getMessages } from "../utils/indexedDb";

import type { Message } from "../types";
import { getDebateTitle, getDebateMsgs } from "../utils/saveDebateInDb";

interface UseDebateDataOptions {
  debateId: string | undefined;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setDebateTitle: React.Dispatch<React.SetStateAction<string>>;
}

export function useDebateData({ debateId, setMessages, setDebateTitle }: UseDebateDataOptions) {
  const [isLoadingFromDb, setIsLoadingFromDb] = useState<boolean>(true);

  useEffect(() => {
    if (!debateId) {
      setIsLoadingFromDb(false);
      return;
    }

    let cancelled = false;

    (async () => {
      setIsLoadingFromDb(true);

      async function getMessagesFromDb(debateId: string) {
        try {
          // const msgs = await getMessages(debateId);
          const msgs = await getDebateMsgs(debateId);
          if (!cancelled) {
            setMessages(msgs);
          }
        } catch (error) {
          console.error("Error loading messages from IndexedDB:", error);
        }
      }

      async function getDebateTitleFromDb(debateId: string) {
        try {
          // const allDebates = await getAllDebates();
          const allDebates = await getDebateTitle();
          const debate = allDebates.find((d) => d.debateId === debateId);
          if (debate && !cancelled) {
            setDebateTitle(debate.debateTitle);
          }
          console.log("debate titles from indexDB", debate);
        } catch (error) {
          console.error("Error loading debate title from IndexedDB:", error);
        }
      }

      await Promise.all([getMessagesFromDb(debateId), getDebateTitleFromDb(debateId)]);

      if (!cancelled) {
        setIsLoadingFromDb(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [debateId, setDebateTitle, setMessages]);

  return { isLoadingFromDb };
}
