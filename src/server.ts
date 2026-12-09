import app from "./app.js";
import { connectDB } from "./config/db.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import connectRedis from "./config/redis.js";
import subscribe from "./middlewares/subscribe.js";

const startServer = async function () {
  try {
    await connectDB();
    await connectRedis();
    await subscribe();

    const server = app.listen(env.PORT, () => {
      logger.info(`server is listen on ${env.PORT}`);
    });

    server.on("error", (err) => {
      logger.warn(err, "something went wrong during running server");
    });

    server.on("listening", () => {
      logger.info("server is running successfully");
    });
  } catch (error) {
    if (error instanceof Error) {
      logger.error(error.message);
    } else {
      logger.error(error);
      logger.error("something went wrong , server is not running properly");
      process.exit(1);
    }
  }
};

startServer();
