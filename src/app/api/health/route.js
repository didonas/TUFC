import { NextResponse } from "next/server";
import { checkPostgresConnection } from "@/lib/postgres";
import { checkRedisConnection } from "@/lib/redis";

export const dynamic = "force-dynamic";

export async function GET() {
  const [redis, postgres] = await Promise.all([checkRedisConnection(), checkPostgresConnection()]);

  if (redis.error) {
    console.error("[Health] Redis check failed:", redis.error);
  }
  if (postgres.error) {
    console.error("[Health] PostgreSQL check failed:", postgres.error);
  }

  const isHealthy = redis.status === "connected" && postgres.status === "connected";

  return NextResponse.json(
    {
      status: isHealthy ? "ok" : "degraded",
      services: {
        redis: redis.status,
        postgres: postgres.status,
      },
    },
    { status: isHealthy ? 200 : 503 },
  );
}
