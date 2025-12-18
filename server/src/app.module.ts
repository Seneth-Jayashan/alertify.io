import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { MongooseModule } from "@nestjs/mongoose";
import { ThrottlerModule } from "@nestjs/throttler";

import { AuthModule } from "./modules/auth/auth.module";
import { UsersModule } from "./modules/users/users.module";
import { WebsitesModule } from "./modules/websites/websites.module";
import { NotificationsModule } from "./modules/notifications/notifications.module";
import { JobsModule } from "./modules/jobs/jobs.module";
import { SnapshotsModule } from "./modules/snapshots/snapshots.module";

@Module({
  imports: [
    // ✅ MUST BE FIRST
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ".env",
    }),

    // ✅ FIXED Mongo connection
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>("MONGO_URI"),
      }),
    }),

    // ✅ Throttler v6+
    ThrottlerModule.forRoot([
      {
        ttl: 60,
        limit: 100,
      },
    ]),

    AuthModule,
    UsersModule,
    WebsitesModule,
    NotificationsModule,
    JobsModule,
    SnapshotsModule,
  ],
})
export class AppModule {}
