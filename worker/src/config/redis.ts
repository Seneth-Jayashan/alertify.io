import { ConnectionOptions } from "bullmq";

const host = process.env.REDIS_HOST;
const port = Number(process.env.REDIS_PORT);

console.log("🔴 Redis ENV CHECK:", { host, port });

if (!host || Number.isNaN(port)) {
  throw new Error(
    "❌ Redis config invalid. Check .env file and dotenv loading",
  );
}

export const redisConnection: ConnectionOptions = {
  host,
  port,
};
