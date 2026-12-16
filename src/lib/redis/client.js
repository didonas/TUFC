import "server-only";
import { createClient } from "redis";
import { redisConfigSchema } from "@/schemas";

function getRedisUrl() {
  const parsed = redisConfigSchema.parse({
    url: process.env.REDIS_URL,
  });

  return parsed.url;
}

function createConfiguredRedisClient() {
  const client = createClient({
    url: getRedisUrl(),
    socket: {
      connectTimeout: 3000,
      reconnectStrategy: (retries) => {
        if (retries > 5) {
          return new Error("Redis reconnection limit exceeded");
        }
        return Math.min(retries * 100, 500);
      },
    },
  });

  client.on("error", (error) => {
    console.error("[Redis] Connection error:", error);
  });

  return client;
}

function getGlobalState() {
  if (!globalThis.__unitedFcRedis) {
    globalThis.__unitedFcRedis = {};
  }

  return globalThis.__unitedFcRedis;
}

export function getRedisClient() {
  const state = getGlobalState();

  if (state.client) {
    return state.client;
  }

  const client = createConfiguredRedisClient();
  state.client = client;
  return client;
}

export async function connectRedis() {
  const state = getGlobalState();
  const client = getRedisClient();

  if (client.isOpen) {
    return client;
  }

  if (!state.connectPromise) {
    state.connectPromise = client.connect().finally(() => {
      state.connectPromise = undefined;
    });
  }

  return state.connectPromise;
}

export async function disconnectRedis() {
  const state = getGlobalState();
  const client = state.client;

  if (!client) {
    return;
  }

  try {
    if (client.isOpen) {
      await client.quit();
    }
  } catch (error) {
    console.error("[Redis] Error during disconnect:", error);
    client.destroy();
  } finally {
    state.client = undefined;
    state.connectPromise = undefined;
  }
}

export async function checkRedisConnection() {
  try {
    const client = await connectRedis();
    await client.ping();
    return { status: "connected" };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown Redis error";
    return { status: "disconnected", error: message };
  }
}
