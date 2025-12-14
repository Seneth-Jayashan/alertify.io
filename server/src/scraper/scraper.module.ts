import { Module, forwardRef } from '@nestjs/common'; // <--- Import forwardRef
import { BullModule } from '@nestjs/bullmq';
import { ScraperService } from './scraper.service';
import { ScraperProcessor } from './scraper.processor';
import { SnapshotsModule } from '../snapshots/snapshots.module';
import { WebsitesModule } from '../websites/websites.module';
import { NotificationsModule } from '../notifications/notifications.module'; // Import
import { AiModule } from '../ai/ai.module'; // Import

@Module({
  imports: [
    BullModule.registerQueue({ name: 'scrape-queue' }),
    SnapshotsModule,
    forwardRef(() => WebsitesModule), // <--- Wrap with forwardRef
    NotificationsModule,
    AiModule
  ],
  providers: [ScraperService, ScraperProcessor],
  exports: [BullModule, ScraperService],
})
export class ScraperModule {}