import { NestFactory } from '@nestjs/core';

import { AppModule } from './app.module';

const PORT = 3001;
const FRONTEND_ORIGIN = 'http://localhost:3000';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: FRONTEND_ORIGIN,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  });

  await app.listen(PORT);
  console.log(`API running on http://localhost:${PORT}`);
  console.log(`CORS enabled for ${FRONTEND_ORIGIN}`);
}

bootstrap();
