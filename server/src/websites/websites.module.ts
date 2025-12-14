import { Module, forwardRef } from '@nestjs/common'; // <--- Import forwardRef
import { MongooseModule } from '@nestjs/mongoose';
import { WebsitesService } from './websites.service';
import { WebsitesController } from './websites.controller';
import { Website, WebsiteSchema } from './schemas/website.schema';
import { ScraperModule } from '../scraper/scraper.module';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Website.name, schema: WebsiteSchema }]),
    forwardRef(() => ScraperModule), // <--- Wrap with forwardRef
  ],
  controllers: [WebsitesController],
  providers: [WebsitesService],
  exports: [WebsitesService],
})
export class WebsitesModule {}