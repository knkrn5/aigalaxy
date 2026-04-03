import { useEffect, useRef } from "react";

interface UseAutoScrollOptions {
  dependencies: unknown[];
  smooth?: boolean;
}

export function useAutoScroll({ dependencies, smooth = true }: UseAutoScrollOptions) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = (isSmooth: boolean = smooth) => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({
        behavior: isSmooth ? "smooth" : "auto",
        block: "end",
      });
    }
  };

  useEffect(() => {
    scrollToBottom(smooth);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, dependencies);

  return { messagesEndRef, scrollToBottom };
}

