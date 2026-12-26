import { AdminModule as AdminJSModule } from "@adminjs/nestjs";
import * as AdminJSTypeorm from "@adminjs/typeorm";
import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import AdminJS from "adminjs";
import { DataSource } from "typeorm";
import { HashUtil } from "../../common/utils/hash.util";
import { User } from "../../modules/users/entities/user.entity";

const authenticate = async (email: string, password: string) => {
  const user = await User.findOneBy({
    email: email,
  });

  if (user && (await HashUtil.compare(password, user.password))) {
    return { email: user.email, password: user.password };
  }

  return null;
};

AdminJS.registerAdapter({
  Resource: AdminJSTypeorm.Resource,
  Database: AdminJSTypeorm.Database,
});

@Module({
  imports: [
    AdminJSModule.createAdminAsync({
      imports: [ConfigModule],
      inject: [DataSource, ConfigService],
      useFactory: (dataSource: DataSource, configService: ConfigService) => {
        const isProd = configService.get<string>("app.env") === "production";
        const sessionSecret = configService.get<string>("ADMIN_SESSION_SECRET");
        if (isProd && !sessionSecret) {
          throw new Error(
            "ADMIN_SESSION_SECRET must be set in production"
          );
        }
        const effectiveSecret = sessionSecret || "local-dev-secret";
        return {
          adminJsOptions: {
            rootPath: "/admin",
            databases: [dataSource],
          },
          auth: {
            authenticate,
            cookieName: "adminjs",
            cookiePassword: effectiveSecret,
          },
          sessionOptions: {
            resave: true,
            saveUninitialized: true,
            secret: effectiveSecret,
          },
        };
      },
    }),
  ],
})
export class AdminModule {}
