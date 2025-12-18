import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { Notification, NotificationSchema } from "../../schemas/notification.schema";
import { NotificationsService } from "./notifications.service";
import { NotificationsGateway } from "./notifications.gateway/notifications.gateway.gateway";

import { PushService } from "./providers/push.service";
import { EmailService } from "./providers/email.service";
import { TelegramService } from "./providers/telegram.service";
import { WhatsAppService } from "./providers/whatsapp.service";
import { UsersModule } from "../users/users.module";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Notification.name, schema: NotificationSchema },
    ]),
    UsersModule,
  ],
  providers: [
    NotificationsService,
    NotificationsGateway,
    PushService,
    EmailService,
    TelegramService,
    WhatsAppService,
  ],
  exports: [
    NotificationsService, // ✅ MUST EXPORT
  ],
})
export class NotificationsModule {}
