import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import "dotenv/config";
import { env } from "./env.js";
import { logger } from "./logger.js";

const getForDrizzle = globalThis as unknown as {
  pool: Pool | undefined;
};

const pool =
  getForDrizzle.pool ??
  new Pool({
    host: env.DB_HOST,
    user: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_DATABASE,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  });

if (env.NODE_ENV !== "production") {
  getForDrizzle.pool = pool;
}

export const db = drizzle(pool);

export const connectDB = async function () {
  try {
    await pool.query("SELECT 1");
    logger.info("Database connected successfully");
  } catch (error) {
    if (error instanceof Error) {
      logger.error(error);
    } else {
      logger.error(error);
      logger.error("Database is not connect to server properly");
    }
    throw error;
  }
};
