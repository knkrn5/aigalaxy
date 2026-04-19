import { FaStop } from "react-icons/fa6";
import { IoIosSend } from "react-icons/io";
import { GiNextButton } from "react-icons/gi";
import type { RoundModeType } from "../../types";

interface SendButtonProps {
  readonly isProResponding: boolean;
  readonly isConResponding: boolean;
  readonly handleSend: () => void;
  readonly InputValue: string;
  readonly debateTitle: string;
  readonly roundMode: RoundModeType;
}

export default function SendButton({
  isProResponding,
  isConResponding,
  handleSend,
  InputValue,
  debateTitle,
  roundMode,
}: SendButtonProps) {
  const getButtonIcon = () => {
    if (isProResponding || isConResponding) {
      return <FaStop className="p-1 w-5 h-5 text-white hover:scale-105" />;
    } else if (roundMode === "withUser") {
      return <IoIosSend className="w-5 h-5 hover:scale-105" />;
    } else if (debateTitle) {
      return <GiNextButton className="w-5 h-5 hover:scale-105" />;
    } else {
      return <IoIosSend className="w-5 h-5 hover:scale-105" />;
    }
  };

  const getButtonTitle = () => {
    if (isProResponding || isConResponding) {
      return "Stop streaming";
    } else if (roundMode === "withUser") {
      return "Send your argument";
    } else if (debateTitle) {
      return "next round";
    } else {
      return "Send message";
    }
  };

  return (
    <button
      type="button"
      onClick={() => {
        handleSend();
      }}
      disabled={
        !isConResponding &&
        !isProResponding &&
        (roundMode === "withUser" ? !InputValue.trim() : !InputValue.trim() && !debateTitle)
      }
      className={` ${
        isProResponding || isConResponding ? "bg-red-600" : "bg-blue-500"
      } text-white p-2 rounded-full  cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
      title={getButtonTitle()}
    >
      {getButtonIcon()}
    </button>
  );
}
