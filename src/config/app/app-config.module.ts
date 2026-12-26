import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { ScheduleModule } from "@nestjs/schedule";
import { AdminModule } from "../admin/admin.module";
import { DatabaseConfigModule } from "../database/database-config.module";
import { SentryModule } from "../sentry/sentry.module";
import configuration from "./configuration";

@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath: `.env.${process.env.NODE_ENV}`,
      isGlobal: true,
      cache: true,
      load: [configuration],
    }),
    DatabaseConfigModule,
    ScheduleModule.forRoot(),
    SentryModule,
    AdminModule,
  ],
})
export class AppConfigModule {}
