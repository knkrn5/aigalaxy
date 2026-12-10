import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { setNextPersona } from "../../stores/slices/debateSlice";
import { useAiDebateContext } from "../../contexts/DebateContext";

export function DebaterSelector() {
  const { messages } = useAiDebateContext();
  const dispatch = useAppDispatch();
  const { nextPersona } = useAppSelector((state) => state.debate);

  const handleTogle = () => {
    dispatch(setNextPersona(nextPersona === "proDebater" ? "conDebater" : "proDebater"));
  };

  useEffect(() => {
    const user = messages.at(-1)?.role;
    if (user) {
      dispatch(setNextPersona(user === "user" ? "conDebater" : "proDebater"));
    }
  }, [messages]);

  return (
    <div className={`relative flex justify-center items-center`}>
      <button
        type="button"
        // title={nextPersona === "proDebater" ? "Reply as Pro Debaters" : "Reply as Con Debaters"}
        title={`Reply as ${nextPersona}`}
        // disabled={messages.length === 0}
        onClick={handleTogle}
        className={`init-button relative w-14 h-6 rounded-full border border-secondary transition-colors duration-300 ${
          nextPersona === "proDebater" ? "bg-primary-inverted" : "bg-tertiary"
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 rounded-full bg-primary shadow-primary transition-transform duration-300 ${
            nextPersona === "proDebater" ? "translate-x-9" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
