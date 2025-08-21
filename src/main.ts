import { NestFactory } from '@nestjs/core';
import { AiModule } from './ai/ai.module';
import 'dotenv/config';

async function bootstrap() {
  const app = await NestFactory.create(AiModule);
  await app.listen(process.env.PORT ?? 3333);
}
bootstrap();
