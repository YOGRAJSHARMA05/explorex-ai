import type { HealthCheckResponse } from "@explorex/shared";
import { prisma } from "../config/database.js";
import { connectRedis } from "../config/redis.js";

export async function getHealthStatus(): Promise<HealthCheckResponse> {
  let database: HealthCheckResponse["services"]["database"] = "disconnected";
  let redis: HealthCheckResponse["services"]["redis"] = "disconnected";

  try {
    await prisma.$queryRaw`SELECT 1`;
    database = "connected";
  } catch {
    database = "disconnected";
  }

  const redisConnected = await connectRedis();
  redis = redisConnected ? "connected" : "disconnected";

  const allConnected = database === "connected" && redis === "connected";

  return {
    status: allConnected ? "ok" : "degraded",
    timestamp: new Date().toISOString(),
    services: { database, redis },
  };
}
