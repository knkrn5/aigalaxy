// import { create } from 'zustand'

// interface Message {
//   id: string;
//   role: "user" | "assistant";
//   content: string;
//   timestamp: Date;
// }

// type State = {
//   messages: Message[]
// }

// type Action = {
//   setMessages: (
//     messages: Message[] | ((prev: Message[]) => Message[])
//   ) => void
//   addMessage: (message: Message) => void
//   clearMessages: () => void
// }


// export const useAiDebateStore = create<State & Action>((set) => ({
//   messages: [],
//   setMessages: (messagesOrUpdater) =>
//     set((state) => ({
//       messages:
//         typeof messagesOrUpdater === 'function'
//           ? (messagesOrUpdater as (prev: Message[]) => Message[])(state.messages)
//           : messagesOrUpdater,
//     })),
//   addMessage: (message) =>
//     set((state) => ({ messages: [...state.messages, message] })),
//   clearMessages: () => set({ messages: [] }),
// }));
