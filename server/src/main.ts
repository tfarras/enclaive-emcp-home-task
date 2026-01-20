import { NestFactory } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';
import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  configureApp(app);
  setupSwagger(app);

  const configService = app.get(ConfigService);
  const port = configService.get<number>('PORT') || 3000;

  await app.listen(port);
}

function configureApp(app: INestApplication) {
  app.enableCors();
  app.enableShutdownHooks();

  app.setGlobalPrefix('api');
}

function setupSwagger(app: INestApplication) {
  const config = new DocumentBuilder()
    .setTitle('EMCP Home Task - API')
    .setDescription('Ping pong API documentation')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);
}

bootstrap();
