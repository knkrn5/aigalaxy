export interface Message {
    id: string;
    role: "user" | "assistant";
    name?: string;
    content: string;
    timestamp: Date;
}
