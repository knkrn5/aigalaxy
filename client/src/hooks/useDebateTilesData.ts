import { useEffect, useState } from "react";
import { getAllDebates, getMessages } from "../utils/indexedDb";

import type { Message } from "../types";
import { getDebateTitle, getDebateMsgs } from "../api/debateDataInDb";
import { useAppSelector } from "../stores/storeHook";
import { useSelector } from "react-redux";
import { useAiDebateContext } from "../contexts/DebateContext";
import { selectIsUserAuthenticated } from "../stores/slices/userSlice";

// interface UseDebateDataOptions {
//   debateId: string | undefined;
//   setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
//   setDebateTitle: React.Dispatch<React.SetStateAction<string>>;
// }

export function useDebateTitlesData() {
  const [isFetchTitles, setIsFetchTitles] = useState<boolean>(true);
  const [debateTitles, setDebateTitles] = useState<Array<{ debateId: string; debateTitle: string }>>([]);

  const isUserAuthenticated = useAppSelector(selectIsUserAuthenticated);

  useEffect(() => {
    // let cancelled = false;

    (async () => {
      setIsFetchTitles(true);

      async function getDebateTitleFromDb() {
        try {
          // setIsFetchTitles(false);

          // const allDebates = await getAllDebates();
          const debateTilesData = await getDebateTitle();
          setDebateTitles(debateTilesData);
        } catch (error) {
          console.error("Error loading debate title from DB:", error);
        } finally {
          setIsFetchTitles(false);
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
  }, [isUserAuthenticated]);

  return { isFetchTitles, debateTitles };
}
