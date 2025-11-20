import React from 'react'
import { FaStop } from 'react-icons/fa6';
import { IoIosSend } from 'react-icons/io';
import { GiNextButton } from "react-icons/gi";

interface SendButtonProps {
    readonly isProResponding: boolean;
    readonly isConResponding: boolean;
    readonly stopStreaming: () => void;
    readonly handleSend: () => void;
    readonly InputValue: string;
    readonly debateTitle: string;
}

export default function SendButton({ isProResponding, isConResponding, stopStreaming, handleSend, InputValue, debateTitle }: SendButtonProps) {
    const getButtonIcon = () => {
        if (isProResponding || isConResponding) {
            return <FaStop className="p-1 w-5 h-5 text-white hover:scale-105" />;
        } else if (debateTitle) {
            return <GiNextButton className="w-5 h-5 hover:scale-105" />;
        } else {
            return <IoIosSend className="w-5 h-5 hover:scale-105" />;
        }
    };

    const getButtonTitle = () => {
        if (isProResponding || isConResponding) {
            return "Stop streaming";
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
                console.log("button clicked");

                if (isProResponding || isConResponding) {
                    console.log("stoping stream");
                    stopStreaming();
                } else {
                    handleSend();
                }
            }}
            disabled={
                !isConResponding &&
                !isProResponding &&
                !InputValue.trim() &&
                !debateTitle
            }
            className={` ${isProResponding || isConResponding ? "bg-red-600" : "bg-blue-500"
                } text-white p-2 rounded-full  cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed`}
            title={getButtonTitle()}
        >
            {getButtonIcon()}
        </button>
    )
}
