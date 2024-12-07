import "dotenv/config";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./schema.js";

// console.log(process.env);
export const db = drizzle({
  connection: {
    // connectionString: process.env.DATABASE_URL!,
    host: process.env.POSTGRES_HOST!,
    database: process.env.POSTGRES_DB!,
    password: process.env.POSTGRES_PASSWORD!,
    user: process.env.POSTGRES_USER!,
    port: Number.parseInt(process.env.POSTGRES_PORT!),
  },
  schema,
});

export type Database = typeof db;
