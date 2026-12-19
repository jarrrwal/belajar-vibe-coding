import { sql } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { env } from "../config/env";
import * as schema from "./schema";

const pool = env.databaseUrl ? mysql.createPool(env.databaseUrl) : null;

export const db = pool ? drizzle(pool, { schema, mode: "default" }) : null;

/**
 * Verifies MySQL connectivity by executing a lightweight ping query.
 */
export async function checkDatabaseConnection(): Promise<{
  connected: boolean;
  error?: string;
}> {
  if (!db) {
    return {
      connected: false,
      error: "DATABASE_URL is not configured",
    };
  }

  try {
    await db.execute(sql`SELECT 1`);
    return { connected: true };
  } catch (err) {
    return {
      connected: false,
      error: err instanceof Error ? err.message : "Unknown database error",
    };
  }
}
