import { Worker } from "bullmq";
import { redisConnection } from "../config/redis.js";
import { scrapeWebsite } from "../scraper/scraper.service.js";
import { normalizeItems } from "../utils/normalize.js";
import { apiClient } from "../api/api.client.js";

new Worker(
  "scrape-queue",
  async (job) => {
    const { url, websiteId, userId } = job.data;

    console.log("🔍 Scraping:", url);

    const rawItems = await scrapeWebsite(url);
    const items = normalizeItems(rawItems);

    const res = await apiClient.post(
      "/internal/scrape-result",
      {
        websiteId,
        userId,
        items,
      },
    );

    console.log(
      `🚨 New items detected: ${res.data.newCount}`,
    );

    return res.data;
  },
  {
    connection: redisConnection,
    concurrency: Number(process.env.WORKER_CONCURRENCY || 2),
  },
);
