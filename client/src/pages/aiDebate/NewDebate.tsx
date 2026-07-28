import { useEffect } from "react";
import { useAiDebateContext } from "../../contexts/DebateContext";

export default function NewChat() {
  const { setMessages, setDebateTitle } = useAiDebateContext();
  // const [welcomeMsg, setWelcomeMsg] = useState("Welcome to AI Galaxy");

  useEffect(() => {
    setDebateTitle("");
    setMessages([]);

    // Inject inline script for testing
    const script = document.createElement("script");
    script.textContent = `console.log("Inline script executed from NewDebate");`;
    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <div className="flex items-end justify-center h-1/2">
      <h2 className="text-2xl font-Bitcount-Grid-Double text-primary font-bold text-theme">Welcome to AI Galaxy</h2>

      <img
        src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=800&auto=format&fit=crop"
        alt="Galaxy stars"
        className="w-50 h-auto rounded-xl"
      />
    </div>
  );
}
