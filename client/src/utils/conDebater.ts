// import type { Dispatch, RefObject, SetStateAction } from "react";
// import type { Models, Message, DebaterProps, CurrentMsgState } from "../types";
// import { debater } from "./debater";

// interface ConDebaterProps extends DebaterProps {
//   conDebaterModel: Models;
//   setIsConResponding: Dispatch<SetStateAction<boolean>>;
//   setCurrentConMsg: Dispatch<SetStateAction<CurrentMsgState>>;
// }

// export async function conDebater(props: ConDebaterProps): Promise<Message[]> {
//   return debater({
//     ...props,
//     llm: props.conDebaterModel,
//     persona: "conDebater",
//     setIsResponding: props.setIsConResponding,
//     setCurrentMsg: props.setCurrentConMsg,
//   });
// }
