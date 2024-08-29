import { NestFactory } from '@nestjs/core';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';
import { ValidationError } from 'class-validator';
import { errorWithValidation } from './utils/response.config';
import { WsAdapter } from '@nestjs/platform-ws';
// import { PermissionsGuard } from './rbac/permissions.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });
  // app.useGlobalGuards(new PermissionsGuard());
  app.useWebSocketAdapter(new WsAdapter(app));

  app.useGlobalPipes(
    new ValidationPipe({
      exceptionFactory: (errors) => {
        const result = errors.map((error) => ({
          field: error.property,
          message: Object.values(error.constraints).join(', '),
        }));
        var object = result.reduce(
          (obj, item) => Object.assign(obj, { [item.field]: item.message }), {});
          console.log('RESULTTTTT:: ',object, result);

        return new BadRequestException(errorWithValidation(object, 'Input validation failed'));
      },
      //stopAtFirstError: true,
    }),
  );
  app.setGlobalPrefix('api/v1');

  //console.log(process.env.PORT, process.env.DB_NAME);
  // const app = await NestFactory.create(AppModule);
  // app.useWebSocketAdapter(new WsAdapter(app));
  await app.listen(4000);
  console.log(`Application is running on: ${await app.getUrl()}`);
}
bootstrap();
