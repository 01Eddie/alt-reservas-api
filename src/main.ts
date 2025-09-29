import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { WinstonLogger } from './common/logger/winston-logger.service';
import { AllExceptionsFilter } from './common/filters/all-exceptions.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  const logger = new WinstonLogger();

  app.useLogger(logger);
  app.useGlobalFilters(new AllExceptionsFilter(logger));

  app.setGlobalPrefix('api/');

  app.enableCors({
    origin: process.env.FRONTEND_URL ?? "http://localhost:3001",
    // origin: true,
    methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
    credentials: true,
  });

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true,
  }));

  const config = new DocumentBuilder()
    .setTitle('API REST de Reservas')
    .setDescription('API REST con NestJS + Prisma + PostgreSQL')
    .setVersion('1.0')
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(process.env.PORT ?? 3000);
  console.log('Server corriendo en process.env.PORT ?? 3000');
  console.log('Swagger disponible en process.env.PORT ?? 3000/api');
}
bootstrap();
