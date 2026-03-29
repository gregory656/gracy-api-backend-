import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

// Load environment variables from .env for Nest runtime.
// Prisma CLI loads .env via prisma.config.ts, but Nest does not automatically.
import 'dotenv/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
