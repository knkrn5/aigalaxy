import { createContext, useContext } from "react";

export type status = "success" | "error" | "info" | "warn";

export interface AuthContextType {
  authToaster: (message: string, status?: status) => void;
  refetchProfile?: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  console.log("context", context);
  if (!context) throw new Error("Either Value of AuthContext is null Or useAuthContext is not within Provider");
  return context;
};
