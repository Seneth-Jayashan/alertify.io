import { Queue } from "bullmq";
import { redisConnection } from "../redis.connection";

export const SCRAPE_QUEUE_NAME = "scrape-queue";

export const scrapeQueue = new Queue(SCRAPE_QUEUE_NAME, {
  connection: redisConnection,
});
