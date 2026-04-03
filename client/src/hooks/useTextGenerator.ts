/* import { useState } from "react";
import { chatDirectRes } from "../utils/chatDirectRes";

export function useTextGenerator() {
    const [text, setText] = useState<string>("");

    const validateAndSetTitle = async (userInput: string, persona: string, llmModel: string): Promise<string | null> => {

        try {
            const isDebateable = await chatDirectRes(
                userInput,
                persona,
                llmModel
            );

            setText(isDebateable);

            return text;
        } catch (error) {
            console.error("Error validating debate title:", error);
            return null;
        }
    };

    return { validateAndSetTitle };
}

 */