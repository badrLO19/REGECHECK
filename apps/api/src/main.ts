import { Logger, ValidationPipe } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { NestFactory } from "@nestjs/core";
import { AppModule } from "./app.module";

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { bufferLogs: true });
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: false,
    })
  );
  const config = app.get(ConfigService);
  app.enableCors({
    origin: config.get("WEB_ORIGIN") || "*",
    credentials: true,
  });
  const port = config.get("PORT") || 3001;
  await app.listen(port);
  Logger.log(`API listening on http://localhost:${port}`);
}
bootstrap();

