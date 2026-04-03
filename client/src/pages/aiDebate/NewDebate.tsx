import { useEffect } from "react";
import { useAiDebateContext } from "../../contexts/AiDebateContext";

export default function NewChat() {
  const { setMessages, setDebateTitle } = useAiDebateContext();
  // const [welcomeMsg, setWelcomeMsg] = useState("Welcome to AI Galaxy");

  useEffect(() => {
    setDebateTitle("");
    setMessages([]);
  }, [setMessages, setDebateTitle]);

  return (
    <div className="flex  items-end justify-center h-1/2">
      <h2 className="text-2xl font-Bitcount-Grid-Double text-primary font-bold text-theme">
        Welcome to AI Galaxy
      </h2>
    </div>
  );
}
