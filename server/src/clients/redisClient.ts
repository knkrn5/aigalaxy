import { createClient } from "redis";
import { EnvConfig } from "../configs/envConfigs.js";

const redisClient = createClient({
  url: EnvConfig.envs.REDIS_URL,
});

try {
  await redisClient.connect();
  console.log("🚀 Successfully connected to Redis Database");
} catch (err) {
  console.error("❌ Failed to connect to Redis:", err);
  process.exit(1);
}

export { redisClient };
