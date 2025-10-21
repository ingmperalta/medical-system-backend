import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import constant from './constant';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
const express = require('express');
import * as cookieParser from 'cookie-parser';

const {
  swagger
} = constant;

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.use(cookieParser()); //Cookies

  app.setGlobalPrefix(`${process.env.NEST_PREFIX}`);

  app.enableCors({
    origin: process.env.NEST_CORS_PATH,
    credentials: true, // 🔑 permite enviar cookies
  });

  app.useGlobalPipes(new ValidationPipe({
    transform: true // Transformar tipos de DTO automáticamente
  }));
  app.enableVersioning({type: VersioningType.URI});

  app.use(express.json({limit: '50mb'}));
  app.use(express.urlencoded({limit: '50mb'}));

  const config = new DocumentBuilder()
    .setTitle(swagger.title)
    .setDescription(swagger.description)
    .setVersion(swagger.version)
    .addTag(swagger.tag)
    .addBearerAuth()
    .build(),
    document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup(`${process.env.NEST_PREFIX}/docs`, app, document);

  await app.listen(process.env.NEST_PORT);
}
bootstrap();
