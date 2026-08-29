// AiDebateContext.tsx
import { createContext, useContext } from "react";
import type { AiDebateContextType } from "../types";

export const AiDebateContext = createContext<AiDebateContextType | null>(null);

export const useAiDebateContext = () => {
  const context = useContext(AiDebateContext);
  if (!context) throw new Error("Either Value of AiDebateContext is null Or useAiDebateContext is not within Provider");
  return context;
};
