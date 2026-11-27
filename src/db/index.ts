import { drizzle } from "drizzle-orm/node-postgres";
import { Pool } from "pg";

const databaseUrl = process.env.DATABASE_URL;

let pool: Pool | null = null;
let dbInstance: ReturnType<typeof drizzle> | null = null;

function getPool(): Pool {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!pool) {
    pool = new Pool({
      connectionString: databaseUrl,
    });
  }

  return pool;
}

function getDb() {
  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured");
  }

  if (!dbInstance) {
    dbInstance = drizzle(getPool());
  }

  return dbInstance;
}

export const db = new Proxy({} as ReturnType<typeof drizzle>, {
  get(_target, prop) {
    if (!databaseUrl) {
      throw new Error("DATABASE_URL is not configured");
    }
    const instance = getDb();
    const value = instance[prop as keyof typeof instance];
    if (typeof value === "function") {
      return value.bind(instance);
    }
    return value;
  },
});

export function isDatabaseConfigured(): boolean {
  return !!databaseUrl;
}

export async function closePool() {
  if (pool) {
    await pool.end();
    pool = null;
    dbInstance = null;
  }
}