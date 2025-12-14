import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';
import { Logger } from '@nestjs/common';
import { ScraperService } from './scraper.service';
import { SnapshotsService } from '../snapshots/snapshots.service';
import { WebsitesService } from '../websites/websites.service';
import { NotificationsService } from '../notifications/notifications.service';
import { AiService } from '../ai/ai.service';

@Processor('scrape-queue')
export class ScraperProcessor extends WorkerHost {
  private readonly logger = new Logger(ScraperProcessor.name);

  constructor(
    private readonly scraperService: ScraperService,
    private readonly snapshotsService: SnapshotsService,
    private readonly websitesService: WebsitesService,
    private readonly notificationsService: NotificationsService,
    private readonly aiService: AiService,
  ) {
    super(); // Required by NestJS/BullMQ
  }

  async process(job: Job<any, any, string>): Promise<any> {
    this.logger.log(`🔄 Checking ${job.data.url}`);

    try {
      // 1. Call the Scraper (passing the selector)
      const result = await this.scraperService.scrape(
        job.data.url, 
        job.data.selector
      );
      
      // 2. Save Snapshot & Check for Changes
      const { hasChanged } = await this.snapshotsService.saveScrapeResult(
        job.data.websiteId,
        result
      );

      // 3. Update Website Status (Active + Last Checked)
      await this.websitesService.update(job.data.websiteId, {
        status: 'active',
        lastChecked: new Date(),
      });

      // 4. Send Notification if Changed
      if (hasChanged) {
        this.logger.log(`🔔 ALERT: Change detected on ${job.data.url}`);
        
        // 1. Get the Old Content to compare
        const previousSnapshot = await this.snapshotsService.getLastSnapshot(job.data.websiteId);
        const oldContent = previousSnapshot ? previousSnapshot.content : '';
        
        // 2. Ask AI to summarize
        const aiSummary = await this.aiService.summarizeChange(oldContent, result.content);
        this.logger.log(`🤖 AI Summary: ${aiSummary}`);

        // 3. Get Owner Email
        const email = await this.websitesService.findOwnerEmail(job.data.websiteId);
        
        // 4. Send Smart Alert
        if (email) {
            await this.notificationsService.sendAlert(
            email, 
            job.data.url, 
            `AI Analysis: ${aiSummary}` // <--- Send the AI summary instead of generic text
            );
        }
    }

      return { ...result, hasChanged };

    } catch (error) {
      this.logger.error(`Failed to check ${job.data.url}`);
      
      // Mark as error in DB so user knows it failed
      await this.websitesService.update(job.data.websiteId, { status: 'error' });
      
      throw error;
    }
  }
}