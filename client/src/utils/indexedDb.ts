import type { Message } from "../pages/aiDebate/AiDebatePage";

const DB_NAME = "AI DEBATE DB";
const DB_VERSION = 3;
const STORE_NAME = "chats";

// export interface Message {
//     id: string;
//     role: "user" | "assistant";
//     content: string;
//     timestamp: Date;
// }

// export interface DBChat {
//     debateId: string;
//     debateTitle: string;
//     messages: Message[];
// }


export interface Debates {
    debateId: string;
    debateTitle: string;
}

function openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open(DB_NAME, DB_VERSION);

        req.onupgradeneeded = (event: IDBVersionChangeEvent) => {
            const db = req.result;
            const oldVersion = event.oldVersion;

            if (oldVersion < DB_VERSION) {
                // Delete old stores if they exist
                if (db.objectStoreNames.contains("debate")) {
                    db.deleteObjectStore("debate");
                }
                if (db.objectStoreNames.contains("messages")) {
                    db.deleteObjectStore("messages");
                }
            }

            // Store chat title + id
            if (!db.objectStoreNames.contains("debate")) {
                db.createObjectStore("debate", { keyPath: "debateId" });
            }
            if (!db.objectStoreNames.contains("messages")) {
                db.createObjectStore("messages", { keyPath: "debateId" });
            }
        };

        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}


/* export async function addDebate(debateId: string, debateTitle: string): Promise<string> {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const tx = db.transaction("debate", "readwrite");
        const store = tx.objectStore("debate")

        const req = store.get(debateId);

        req.onsuccess = () => {
            let debate = req.result;
            if (!debate) {
                debate = { debateId, debateTitle };
            }

            debate.debateTitle = debateTitle;

            store.put(debate);

        };

        req.onerror = () => reject(req.error);

        tx.oncomplete = () => resolve(debateId);
        tx.onerror = () => {
            const error = tx.error || new Error("IDB Transaction failed", { cause: tx.error });
            reject(error instanceof Error ? error : new Error(String(error)));
        };
    });
} */


export async function addDebate(debateId: string, debateTitle: string): Promise<string> {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const tx = db.transaction("debate", "readwrite");
        const store = tx.objectStore("debate");

        store.put({ debateId, debateTitle });

        tx.oncomplete = () => resolve(debateId);
        tx.onerror = () => reject(tx.error);
    });
}


export async function getAllDebates(): Promise<Debates[]> {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const tx = db.transaction("debate", "readonly");
        const req = tx.objectStore("debate").getAll();

        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}



export async function saveMessages(debateId: string, message: Message) {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const tx = db.transaction("messages", "readwrite");
        const store = tx.objectStore("messages");

        const req = store.get(debateId);

        req.onsuccess = () => {
            let chatData = req.result;

            // If first time creating message entry
            if (!chatData) {
                chatData = { debateId, messages: [] };
            }

            chatData.messages.push(message);

            store.put(chatData);

        };

        req.onerror = () => reject(req.error);

        tx.oncomplete = () => resolve("messages saved");
        tx.onerror = () => reject(tx.error);
    });
}


export async function getMessages(debateId: string): Promise<Message[]> {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const tx = db.transaction("messages", "readonly");
        const req = tx.objectStore("messages").get(debateId);

        req.onsuccess = () => {
            const data = req.result;
            resolve(data ? data.messages : []);
        };
        req.onerror = () => reject(req.error);
    });
}


export async function deleteChat(chatId: string) {
    const db = await openDB();
    return new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        store.delete(chatId);

        tx.oncomplete = () => {
            resolve();
        };
        tx.onerror = () => {
            reject(tx.error);
        };
    });
}
