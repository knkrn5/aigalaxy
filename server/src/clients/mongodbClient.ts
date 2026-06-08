import { MongoClient } from "mongodb";
import { EnvConfig } from "../configs/envConfigs.js";

process.loadEnvFile(".env");

const client = new MongoClient(EnvConfig.envs.MONGO_DB_URL);

export async function connectMongoDb(dbName: string) {
  try {
    const mc = await client.connect();
    return mc.db(dbName);
  } catch (err) {
    console.error("MongoDB connection error:", err);
    throw err;
  }
}

export async function closeMongoDb() {
  await client.close();
}

process.on("SIGINT", async () => {
  try {
    await closeMongoDb();
    console.log("MongoDB connection closed gracefully");
    process.exit(0);
  } catch (err) {
    console.error("Error closing MongoDB connection:", err);
    process.exit(1);
  }
});
