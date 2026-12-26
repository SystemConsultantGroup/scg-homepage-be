import { Module } from "@nestjs/common";
import { APP_FILTER } from "@nestjs/core";
import { HttpExceptionFilter } from "./common/filters/http-exception.filter";
import { AppConfigModule } from "./config/app/app-config.module";
import { ActivitiesModule } from "./modules/activities/activities.module";
import { ContributionsModule } from "./modules/contributions/contributions.module";
import { PhotosModule } from "./modules/photos/photos.module";
import { ProjectsModule } from "./modules/projects/projects.module";
import { UsersModule } from "./modules/users/users.module";

@Module({
  imports: [
    AppConfigModule,
    UsersModule,
    ProjectsModule,
    ActivitiesModule,
    PhotosModule,
    ContributionsModule,
  ],
  providers: [
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
