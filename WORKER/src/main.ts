import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { ExpressAdapter } from '@bull-board/express';
import { setupBullBoard } from './queues/bull-board';

import { Queue } from 'bullmq';
import { getQueueToken } from '@nestjs/bullmq';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // cria adapter do bull board
  const serverAdapter = new ExpressAdapter();
  serverAdapter.setBasePath('/admin/queues');

  // pega a fila registrada no Nest
  const emailQueue = app.get<Queue>(getQueueToken('email'));

  setupBullBoard(serverAdapter, [emailQueue]);

  app.use('/admin/queues', serverAdapter.getRouter());

  await app.listen(3001);
}
bootstrap();
