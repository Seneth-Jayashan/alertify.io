import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";

import { Notification } from "../../schemas/notification.schema";
import { NotificationsGateway } from "./notifications.gateway/notifications.gateway.gateway";

// Providers
import { PushService } from "./providers/push.service";
import { EmailService } from "./providers/email.service";
import { TelegramService } from "./providers/telegram.service";
import { WhatsAppService } from "./providers/whatsapp.service";
import { UsersService } from "../users/users.service";

@Injectable()
export class NotificationsService {
  constructor(
    @InjectModel(Notification.name)
    private notificationModel: Model<Notification>,
    private gateway: NotificationsGateway,
    private push: PushService,
    private email: EmailService,
    private telegram: TelegramService,
    private whatsapp: WhatsAppService,
      private usersService: UsersService, // ✅ ADD

  ) {}

  async notifyUser({
    userId,
    websiteId,
    title,
    link,
    methods,
  }: {
    userId: string;
    websiteId: string;
    title: string;
    link: string;
    methods: string[];
  }) {
    // 1️⃣ Fan-out (external channels)
    await Promise.allSettled(
      methods.map((method) =>
        this.sendByMethod(method, title, link, userId),
      ),
    );

    // 2️⃣ Save notification (in-app)
    const notification = await this.notificationModel.create({
      userId,
      websiteId,
      title,
      link,
      method: "in-app",
      status: "sent",
    });

    // 3️⃣ Real-time WebSocket push (optional)
    this.gateway.sendToUser(userId, {
      id: notification._id,
      title,
      link,
      createdAt: notification.createdAt ?? new Date(),
    });
  }

private async sendByMethod(
  method: string,
  title: string,
  link: string,
  userId: string,
) {
  switch (method) {
    case "push": {
      const user = await this.usersService.findById(userId);
      return this.push.send(
        title,
        link,
        user.pushTokens || [],
      );
    }
    case "email":
      return this.email.send(title, link);
    case "telegram":
      return this.telegram.send(title, link);
    case "whatsapp":
      return this.whatsapp.send(title, link);
  }
}


  async getUserNotifications(userId: string) {
    return this.notificationModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .limit(50);
  }
}
