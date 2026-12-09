import { z } from "zod";
import dotenv from "dotenv";
dotenv.config({ quiet: true });

const envSchema = z.object({
  PORT: z.coerce.number().int().min(1).max(65535).default(5000),
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  SESSION_SECRET: z
    .string()
    .trim()
    .min(1, "session secret is required to connect"),
  DATABASE_URL: z
    .string()
    .trim()
    .min(1, "database url is required to connect to server"),
  REDIS_URL: z
    .string()
    .trim()
    .min(1, "redis url is required to connect to server"),

  DB_HOST: z.string().trim().min(1, "db host is required"),
  DB_PORT: z.coerce.number().int().min(1).max(65535).default(5432),
  DB_USER: z.string().trim().min(1, "db user name is required"),
  DB_PASSWORD: z.string().trim().min(1, "db password is required"),
  DB_DATABASE: z.string().trim().min(1, "db name is required"),
  POSTGRES_USER: z.string().trim().min(1, "postgres user name is required"),
  POSTGRES_PASSWORD: z.string().trim().min(1, "postgress password is required"),
  POSTGRES_DB: z.string().trim().min(1, "postgress db name is required"),
});

const ParsedEnv = envSchema.safeParse(process.env);

if (!ParsedEnv.success) {
  console.log("invalid enviromental variables");
  console.error(ParsedEnv.error.issues);
  process.exit(1);
}

export const env = ParsedEnv.data;
