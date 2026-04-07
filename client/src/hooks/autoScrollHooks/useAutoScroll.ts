import { useEffect } from "react";

interface UseAutoScrollOptions {
  containerRef: React.RefObject<HTMLDivElement | null>;
  dependencies: unknown[];
  smooth?: boolean;
  threshold?: number;
}

export function useAutoScroll({ containerRef, dependencies, smooth = true, threshold = 0.1 }: UseAutoScrollOptions) {
  const isNearBottom = () => {
    // if threshold is 0, allowing bypassing the near bottom check
    if (threshold === 0) return true;

    const container = containerRef.current;

    // if container is not found/present, then obviously we don't have anything to sroll
    if (!container) return false;

    // if container is present, check if it is not scrollable. If not scrollable, treat as bottom (allow auto-scroll)
    if (container.scrollHeight <= container.clientHeight + 1) {
      return true;
    }

    //if container is scrollable, check if user is near bottom
    const { scrollTop, scrollHeight, clientHeight } = container;

    // console.log(name + "scorlldata", { scrollTop, scrollHeight, clientHeight });

    const calculatedThreshold = Math.max(clientHeight * threshold, 100);
    const distanceFromBottom = scrollHeight - (scrollTop + clientHeight);

    return distanceFromBottom <= calculatedThreshold;
  };

  const scrollToBottom = (isSmooth: boolean = smooth) => {
    containerRef.current?.scrollTo({
      top: containerRef.current.scrollHeight,
      behavior: isSmooth ? "smooth" : "auto",
    });
  };

  useEffect(() => {
    // only auto-scroll if user is near bottom
    if (isNearBottom()) {
      scrollToBottom(smooth);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { scrollToBottom };
}
