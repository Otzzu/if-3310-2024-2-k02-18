import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema.js";
import { Redis } from "ioredis";
import { Pool } from "pg";

// console.log(process.env);

export const db = drizzle({
  connection: {
    // connectionString: process.env.DATABASE_URL!,
    host: process.env.POSTGRES_HOST!,
    database: process.env.POSTGRES_DB!,
    password: process.env.POSTGRES_PASSWORD!,
    user: process.env.POSTGRES_USER!,
    port: Number.parseInt(process.env.POSTGRES_PORT!),
    min: 5,
    max: 20,
  },
  schema,
});

export const redis = new Redis(process.env.REDIS_URL!);

redis.on("connect", () => console.log("Redis connected"));
redis.on("error", (err) => console.error("Redis error:", err));

export type Cache = typeof redis;

export type Database = typeof db;
