const DB_NAME = "AIChatSimpleDB";
const DB_VERSION = 1;
const STORE_NAME = "chats";

export interface Message {
    id: string;
    role: "user" | "assistant";
    content: string;
    timestamp: Date;
}

export interface DBChat {
    chatId: string;
    debateTitle: string;
    messages: Message[];
}

export function openDB(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        // Defining the object store Schema
        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE_NAME)) {
                db.createObjectStore(STORE_NAME); // key = chatId, value = Message[]
            }
        };
        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });
}


export async function saveMessages(chatId: string, messagesInDb: DBChat) {

    const db = await openDB();
    return new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        store.put(messagesInDb, chatId);

        tx.oncomplete = () => {
            db.close();
            resolve();
        };
        tx.onerror = () => {
            db.close();
            reject(tx.error);
        };
    });
}

export async function getMessages(chatId: string): Promise<DBChat> {
    const db = await openDB();
    const tx = db.transaction(STORE_NAME, "readonly");
    const store = tx.objectStore(STORE_NAME);

    return new Promise((resolve, reject) => {
        const req = store.get(chatId);
        req.onsuccess = () => {
            // const dbChat = req.result as DBChat | undefined;
            db.close();
            // console.log("indexdb", req.result)
            resolve(req.result ? req.result : []);
        };
        req.onerror = () => {
            db.close();
            reject(req.error);
        };
    });
}
export async function deleteChat(chatId: string) {
    const db = await openDB();
    return new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        const store = tx.objectStore(STORE_NAME);
        store.delete(chatId);

        tx.oncomplete = () => {
            db.close();
            resolve();
        };
        tx.onerror = () => {
            db.close();
            reject(tx.error);
        };
    });
}

export function getAllChats(): Promise<Map<string, Message[]>> {
    return new Promise((resolve, reject) => {
        openDB().then(db => {
            // 1. Start a transaction in "readonly" mode
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);

            // 2. Create requests to get all keys and all values
            const getKeysRequest = store.getAllKeys();
            const getValuesRequest = store.getAll();

            // This will hold our final result
            const chatMap = new Map<string, Message[]>();

            // 3. When the transaction completes, resolve the promise
            tx.oncomplete = () => {
                // The requests below will have already succeeded by this point
                const keys = getKeysRequest.result as string[];
                const values = getValuesRequest.result as DBChat[];

                // 4. Combine keys and values into a Map
                for (let i = 0; i < keys.length; i++) {
                    chatMap.set(keys[i], values[i].messages);
                }

                db.close();
                resolve(chatMap);
            };

            // 5. Handle any errors on the transaction
            tx.onerror = () => {
                db.close();
                reject(tx.error);
            };

        }).catch(reject); // Handle errors from openDB()
    });
}
export function getAllChatsWithCursor(): Promise<Map<string, Message[]>> {
    return new Promise((resolve, reject) => {
        openDB().then(db => {
            const tx = db.transaction(STORE_NAME, "readonly");
            const store = tx.objectStore(STORE_NAME);
            const chatMap = new Map<string, Message[]>();

            // Create a cursor request
            const request = store.openCursor();

            request.onsuccess = () => {
                const cursor = request.result;
                if (cursor) {
                    // A record was found
                    const chatId = cursor.key as string;
                    const messages = cursor.value as Message[];
                    chatMap.set(chatId, messages);

                    // Move to the next record
                    cursor.continue();
                } else {
                    // No more records, we are done iterating
                    resolve(chatMap);
                }
            };

            request.onerror = () => {
                reject(request.error);
            };
        }).catch(reject);
    });
}


export async function getAllChatKeys(): Promise<string[]> {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);

        const request = store.getAllKeys();

        request.onsuccess = () => resolve(request.result as string[]);
        request.onerror = () => reject(request.error);
    });
}


export async function getAllChatValues(): Promise<DBChat[]> {
    const db = await openDB();

    return new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const store = tx.objectStore(STORE_NAME);

        const request = store.getAll();

        request.onsuccess = () => resolve(request.result as DBChat[]);
        request.onerror = () => reject(request.error);
    });
}