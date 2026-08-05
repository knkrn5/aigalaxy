import { useEffect } from "react";
import { useAiDebateContext } from "../../contexts/DebateContext";

export default function NewChat() {
  const { setMessages, setDebateTitle } = useAiDebateContext();
  // const [welcomeMsg, setWelcomeMsg] = useState("Welcome to AI Galaxy");

  useEffect(() => {
    setDebateTitle("");
    setMessages([]);

    console.log(
      "%c🚀 Aigalaxy %cDev Console",
      "color: white; background: linear-gradient(90deg, #6366f1, #8b5cf6); font-size: 24px; font-weight: bold; padding: 8px 16px; border-radius: 6px 0 0 6px;",
      "color: white; background: #1e1b4b; font-size: 24px; font-weight: bold; padding: 8px 16px; border-radius: 0 6px 6px 0;",
    );

    console.log("%cHold On!", "font-size: 48px; font-weight: bold; color: #5865F2; text-shadow: 1px;");

    console.log(
      "%cCopy Pasting anything in here could give attackers access to your Aigalaxy account.",
      "font-size: 20px; color: red; font-weight: bold;",
    );
  }, []);

  return (
    <div className="flex items-end justify-center h-1/2">
      <h2 className="text-2xl font-Bitcount-Grid-Double text-primary font-bold text-theme">Welcome to AI Galaxy</h2>

      <img
        src="https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=800&auto=format&fit=crop"
        alt="Galaxy stars"
        className="w-50 h-auto rounded-xl"
      />

      <form action="http://localhost:3000/account/profile" method="POST">
      {/* <form action="http://localhost:3000/account/profile" method="GET"> */}
        <input type="text" name="username" value="karan" placeholder="Username" required />
        <input type="password" name="password" value="test" placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
