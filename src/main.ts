import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import 'dotenv/config';
import { Logger, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //habilitamos las validaciones globales
  app.useGlobalPipes(new ValidationPipe({
    whitelist : true,
    forbidNonWhitelisted : true
  }))


  await app.listen(process.env.PORT ?? 3000, process.env.HOST ?? '127.0.0.1');

  Logger.log('servidor ejecutandose')
}

bootstrap();
