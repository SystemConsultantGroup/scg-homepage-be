import { Injectable, OnModuleInit } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import * as Sentry from "@sentry/node";

@Injectable()
export class SentryService implements OnModuleInit {
  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const env = this.configService.get<string>("app.env");

    if (env === "production" || env === "development") {
      Sentry.init({
        dsn: this.configService.get<string>("sentry.dsn"),
        tracesSampleRate: 0.2,
        environment: env,
      });
    }
  }
}
