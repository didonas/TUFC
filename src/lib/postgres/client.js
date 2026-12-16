import "server-only";
import { Pool } from "pg";
import { postgresConfigSchema } from "@/schemas";

function getGlobalState() {
  if (!globalThis.__unitedFcPostgres) {
    globalThis.__unitedFcPostgres = {};
  }

  return globalThis.__unitedFcPostgres;
}

function buildPoolConfig() {
  const parsed = postgresConfigSchema.parse({
    connectionString: process.env.DATABASE_URL,
    host: process.env.POSTGRES_HOST,
    port: process.env.POSTGRES_PORT,
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
  });

  if (parsed.connectionString) {
    return {
      connectionString: parsed.connectionString,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 3000,
    };
  }

  return {
    host: parsed.host,
    port: parsed.port ?? 5432,
    database: parsed.database,
    user: parsed.user,
    password: parsed.password,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 3000,
  };
}

export function getPostgresPool() {
  const state = getGlobalState();

  if (state.pool) {
    return state.pool;
  }

  const pool = new Pool(buildPoolConfig());

  pool.on("error", (error) => {
    console.error("[PostgreSQL] Unexpected pool error:", error);
  });

  state.pool = pool;
  return pool;
}

export async function disconnectPostgres() {
  const state = getGlobalState();
  const pool = state.pool;

  if (!pool) {
    return;
  }

  try {
    await pool.end();
  } finally {
    state.pool = undefined;
  }
}

export async function checkPostgresConnection() {
  try {
    const pool = getPostgresPool();
    await pool.query("SELECT 1");
    return { status: "connected" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown PostgreSQL error";
    return { status: "disconnected", error: message };
  }
}
