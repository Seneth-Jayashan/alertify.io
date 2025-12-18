import { Injectable } from "@nestjs/common";
import { scrapeQueue } from "./queues/scrape.queue";
import { ScrapeJobPayload } from "./types/scrape-job.type";

@Injectable()
export class ScrapeSchedulerService {
  async scheduleScrape(
    payload: ScrapeJobPayload,
    intervalSeconds: number,
  ) {
    const jobId = `scrape:${payload.websiteId}`;

    await scrapeQueue.add(
      "scrape-site",
      payload,
      {
        jobId,
        repeat: {
          every: intervalSeconds * 1000,
        },
        removeOnComplete: true,
        removeOnFail: 100,
        attempts: 3,
        backoff: {
          type: "exponential",
          delay: 5000,
        },
      },
    );
  }

  async removeScrapeJob(websiteId: string) {
    const jobId = `scrape:${websiteId}`;
    await scrapeQueue.removeRepeatableByKey(jobId);
  }
}
