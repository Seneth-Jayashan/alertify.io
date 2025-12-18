import { Module } from "@nestjs/common";
import { ScrapeSchedulerService } from "./scrape-scheduler.service";

@Module({
  providers: [ScrapeSchedulerService],
  exports: [ScrapeSchedulerService],
})
export class JobsModule {}
