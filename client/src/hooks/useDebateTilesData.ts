import { useEffect, useState } from "react";
import { getAllDebates, getMessages } from "../utils/indexedDb";

import type { Message } from "../types";
import { getDebateTitle, getDebateMsgs } from "../api/saveDebateInDb";
import { useAppSelector } from "../stores/storeHook";
import { useSelector } from "react-redux";
import { useAiDebateContext } from "../contexts/AiDebateContext";

// interface UseDebateDataOptions {
//   debateId: string | undefined;
//   setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
//   setDebateTitle: React.Dispatch<React.SetStateAction<string>>;
// }

export function useDebateTitlesData() {
  const [isLoadingFromDb, setIsLoadingFromDb] = useState<boolean>(true);
  const [debateTitles, setDebateTitles] = useState<Array<{ debateId: string; debateTitle: string }>>([]);

  const isAuthenticated = useAppSelector((state) => state.user.isAuthenticated);

  useEffect(() => {
    // let cancelled = false;

    (async () => {
      setIsLoadingFromDb(true);

      async function getDebateTitleFromDb() {
        try {
          setIsLoadingFromDb(false);

          // const allDebates = await getAllDebates();
          const debateTilesData = await getDebateTitle();
          setDebateTitles(debateTilesData);
        } catch (error) {
          console.error("Error loading debate title from DB:", error);
        }
      }

      await getDebateTitleFromDb();

      // if (!cancelled) {
      //   setIsLoadingFromDb(false);
      // }
    })();

    // return () => {
    //   cancelled = true;
    // };
  }, [isAuthenticated]);

  return { isLoadingFromDb, debateTitles };
}
