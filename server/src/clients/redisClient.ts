import { createClient } from "redis";
import { EnvConfig } from "../configs/envConfigs.js";

export const redisClient = createClient({
  url: EnvConfig.envs.REDIS_URL,

  socket: {
    reconnectStrategy: (retries) => {
      if (retries > 5) {
        console.error("❌ Maximum Redis reconnection attempts reached");
        return new Error("Maximum retries reached");
      }

      const delay = Math.min(1000 * 2 ** retries, 30000);

      console.log(`🔄 Redis reconnect attempt ${retries + 1}, retrying in ${delay}ms`);
      return delay;
    },
  },
});

redisClient.on("error", (err) => {
  console.error("Redis Client Error:", err);
});

redisClient.on("connect", () => {
  console.log("Connecting to Redis...");
});

redisClient.on("ready", () => {
  console.log("🚀 Redis is ready");
});

redisClient.on("reconnecting", () => {
  console.log("🔄 Reconnecting to Redis...");
});

await redisClient.connect();
