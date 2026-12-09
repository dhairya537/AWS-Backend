import { logger } from "../config/logger.js";
import { client } from "../config/redis.js";

const subscribe = async function () {
  try {
    logger.info(
      "subscribe function is continously listning for publish function",
    );
    const sub = client.duplicate();
    await sub.connect();
    await sub.subscribe("msg", (msg) => {
      logger.info(msg);
    });
  } catch (error) {
    logger.error("subscribe function is not working properly");
    throw error;
  }
};

export default subscribe;
