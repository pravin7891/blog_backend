import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
// import { PermissionsGuard } from './rbac/permissions.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  // app.useGlobalGuards(new PermissionsGuard());
  app.useGlobalPipes(new ValidationPipe());
  app.setGlobalPrefix('api/v1');
  //console.log(process.env.PORT, process.env.DB_NAME);
  await app.listen(process.env.PORT);
}
bootstrap();
