import { createClient } from "redis";
import { env } from "./env.js";
import { logger } from "./logger.js";

const globalforRedis = globalThis as unknown as {
  client: ReturnType<typeof createClient> | undefined;
};

export const client =
  globalforRedis.client ??
  createClient({
    url: env.REDIS_URL,
  });

client.on("error", (err) => {
  logger.error(err, "redis is not connect to server");
});

client.on("ready", () => {
  logger.info("redis is ready to connect to server");
});

client.on("connect", () => {
  logger.info("redis is connect to server successfully done");
});

if (env.NODE_ENV !== "production") {
  globalforRedis.client = client;
}

const connectRedis = async () => {
  try {
    if (client.isOpen) {
      logger.info("redis use previous connection to connect");
      return;
    }
    await client.connect();
  } catch (error) {
    logger.error(error, "Redis connection failed:");
    throw error;
  }
};

export default connectRedis;
