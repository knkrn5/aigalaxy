import { useEffect, useState } from "react";
import { getAllDebates, getMessages } from "../utils/indexedDb";

import type { Message } from "../types";
import { getDebateTitle, getDebateMsgs } from "../api/saveDebateInDb";
import { useAppSelector } from "../stores/storeHook";
import { useDebateTitlesData } from "./useDebateTilesData";
import { selectIsUserAuthenticated } from "../stores/slices/userSlice";

interface UseDebateDataOptions {
  debateId: string | undefined;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  setDebateTitle: React.Dispatch<React.SetStateAction<string>>;
}

export function useDebateData({ debateId, setMessages, setDebateTitle }: UseDebateDataOptions) {
  const [isLoadingFromDb, setIsLoadingFromDb] = useState<boolean>(true);
  // const [debateTitles, setDebateTitles] = useState<Array<{ debateId: string; debateTitle: string }>>([]);

    const isUserAuthenticated = useAppSelector(selectIsUserAuthenticated);


  const { debateTitles } = useDebateTitlesData();

  // Handle setting the Debate Title
  useEffect(() => {
    if (!debateId || debateTitles.length === 0) return;

    const debate = debateTitles.find((d) => d.debateId === debateId);
    if (debate) {
      setDebateTitle(debate.debateTitle);
    }
  }, [debateId, debateTitles, setDebateTitle]);

  // Handle loading Messages from DB
  useEffect(() => {
    if (!debateId) {
      setIsLoadingFromDb(false);
      return;
    }

    let cancelled = false;

    (async () => {
      setIsLoadingFromDb(true);

      try {
        const msgs = await getDebateMsgs(debateId);
        if (!cancelled) {
          setMessages(msgs);
          setIsLoadingFromDb(false);
        }
      } catch (error) {
        console.error("Error loading messages from IndexedDB:", error);
        if (!cancelled) {
          setIsLoadingFromDb(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [debateId, setMessages, isUserAuthenticated]); // No debateTitles here! So it won't fetch messages twice.

  return { isLoadingFromDb, debateTitles };
}
