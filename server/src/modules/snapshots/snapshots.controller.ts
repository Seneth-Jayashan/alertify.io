import {
  Controller,
  Post,
  Body,
  UseGuards,
} from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { SnapshotsService } from "./snapshots.service";
import { NotificationsService } from "../notifications/notifications.service";
import { UsersService } from "../users/users.service";
import { WebsitesService } from "../websites/websites.service";
import { ScrapeResultDto } from "./dto/scrape-result.dto";
import { InternalGuard } from "../../common/guards/internal.guard";
import { Notification } from "../../schemas/notification.schema";

@UseGuards(InternalGuard)
@Controller("internal/scrape-result")
export class SnapshotsController {
  constructor(
    private snapshotsService: SnapshotsService,
    private notificationsService: NotificationsService,
    private usersService: UsersService,
    private websitesService: WebsitesService,

    @InjectModel(Notification.name)
    private notificationModel: Model<Notification>,
  ) {}

  @Post()
  async handleScrape(@Body() dto: ScrapeResultDto) {
    // 1️⃣ Process scrape result (change detection)
    const newItems =
      await this.snapshotsService.processScrapeResult(
        dto.websiteId,
        dto.items,
      );

    if (newItems.length === 0) {
      return { newCount: 0, items: [] };
    }

    // 2️⃣ Load user & website
    const user = await this.usersService.findById(dto.userId);
    const website = await this.websitesService.findById(dto.websiteId);

    const firstItem = newItems[0];

    // 3️⃣ Count today's notifications for this website
    const startOfToday = new Date();
    startOfToday.setHours(0, 0, 0, 0);

    const todayCount = await this.notificationModel.countDocuments({
      websiteId: dto.websiteId,
      createdAt: { $gte: startOfToday },
    });

    // 4️⃣ Apply per-website rules
    const canNotify = await this.websitesService.canNotify(
      website,
      firstItem.title,
      todayCount,
    );

    if (!canNotify) {
      return { newCount: newItems.length, items: [] };
    }

    // 5️⃣ Resolve user-enabled notification methods
    const enabledMethods = Object.entries(user.notificationMethods)
      .filter(([_, enabled]) => enabled)
      .map(([method]) => method);

    if (enabledMethods.length === 0) {
      return { newCount: newItems.length, items: newItems };
    }

    // 6️⃣ Send notifications
    await this.notificationsService.notifyUser({
      userId: dto.userId,
      websiteId: dto.websiteId,
      title: firstItem.title,
      link: firstItem.url,
      methods: enabledMethods,
    });

    return {
      newCount: newItems.length,
      items: newItems,
    };
  }
}
