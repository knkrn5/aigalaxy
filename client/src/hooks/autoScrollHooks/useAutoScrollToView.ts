/* import { useEffect, useRef } from "react";

interface UseAutoScrollOptions {
  parentContainerRef: React.RefObject<HTMLDivElement | null>;
  dependencies: unknown[];
  smooth?: boolean;
  threshold?: number;
}

export function useAutoScrollToView({
  parentContainerRef,
  dependencies,
  smooth = true,
  threshold = 0.1,
}: UseAutoScrollOptions) {
  const EndDivRef = useRef<HTMLDivElement>(null);

  const isNearBottom = () => {
    const parentContainer = parentContainerRef.current;

    // if here parent container is not , then also allow auto-scroll
    if (!parentContainer) return false;

    // if container is present, check if it is not scrollable. If not scrollable, treat as bottom (allow auto-scroll)
    if (parentContainer.scrollHeight <= parentContainer.clientHeight + 1) {
      return true;
    }

    // if container is scrollable, check if user is near bottom
    const { scrollTop, scrollHeight, clientHeight } = parentContainer;
    // console.log(name + "scorlldata", { scrollTop, scrollHeight, clientHeight });
    const distanceFromBottom = scrollHeight - (scrollTop + clientHeight);

    return distanceFromBottom <= clientHeight * threshold;
  };

  const scrollToBottom = (isSmooth: boolean = smooth) => {
    if (EndDivRef.current) {
      EndDivRef.current.scrollIntoView({
        behavior: isSmooth ? "smooth" : "auto",
        block: "end",
      });
    }
  };

  useEffect(() => {
    if (isNearBottom()) {
      scrollToBottom(smooth);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { EndDivRef, scrollToBottom };
}
 */
