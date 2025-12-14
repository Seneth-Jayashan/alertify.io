import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CORS (so Next.js can talk to it later)
  app.enableCors();

  const PORT = process.env.PORT || 4000;
  await app.listen(PORT);

  Logger.log(`🚀 Server running on http://localhost:${PORT}`, 'Bootstrap');
  Logger.log(`💾 MongoDB & Redis configurations loaded`, 'Bootstrap');
}
bootstrap();