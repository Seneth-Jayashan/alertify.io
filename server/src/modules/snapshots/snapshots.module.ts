import { Module } from "@nestjs/common";
import { MongooseModule } from "@nestjs/mongoose";

import { SnapshotsController } from "./snapshots.controller";
import { SnapshotsService } from "./snapshots.service";

import { Snapshot, SnapshotSchema } from "../../schemas/snapshot.schema";
import { Notification, NotificationSchema } from "../../schemas/notification.schema";

import { NotificationsModule } from "../notifications/notifications.module";
import { UsersModule } from "../users/users.module";
import { WebsitesModule } from "../websites/websites.module";

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Snapshot.name, schema: SnapshotSchema },
      { name: Notification.name, schema: NotificationSchema },
    ]),
    NotificationsModule, // ✅ REQUIRED
    UsersModule,         // already needed
    WebsitesModule,      // already needed
  ],
  controllers: [SnapshotsController],
  providers: [SnapshotsService],
})
export class SnapshotsModule {}
