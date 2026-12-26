import { ClassSerializerInterceptor, ValidationPipe } from "@nestjs/common";
import { NestFactory, Reflector } from "@nestjs/core";
import { ConfigService } from "@nestjs/config";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // ConfigService 설정
  const appConfig = app.get(ConfigService);

  // Global 설정
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: { enableImplicitConversion: true },
    })
  );
  app.useGlobalInterceptors(new ClassSerializerInterceptor(app.get(Reflector)));

  // CORS
  app.enableCors({
    origin:
      appConfig.get("app.env") === "production"
        ? appConfig.get("app.domain")
        : "*",
    credentials: true,
    methods: ["GET", "POST", "PATCH", "DELETE"],
  });

  await app.listen(appConfig.get("app.port"));
}
bootstrap();
