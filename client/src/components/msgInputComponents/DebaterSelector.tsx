import { useEffect, useState } from "react";
import { useAppDispatch, useAppSelector } from "../../stores/storeHook";
import { setNextPersona } from "../../stores/slices/debateSlice";
import { useAiDebateContext } from "../../contexts/AiDebateContext";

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
    <div className="relative flex justify-center items-center">
      <button
        type="button"
        title={nextPersona === "proDebater" ? "Show Pro Debaters" : "Show Con Debaters"}
        onClick={handleTogle}
        className={`relative w-14 h-6 rounded-full cursor-pointer transition-colors duration-300 ${
          nextPersona === "proDebater" ? "bg-green-500" : "bg-gray-300"
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow-lg shadow-gray-900 transition-transform duration-300 ${
            nextPersona === "proDebater" ? "translate-x-9" : "translate-x-1"
          }`}
        />
      </button>
    </div>
  );
}
