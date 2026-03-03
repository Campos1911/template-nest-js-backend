import { Processor, WorkerHost } from '@nestjs/bullmq';
import { Job } from 'bullmq';

@Processor('email')
export class EmailProcessor extends WorkerHost {
  async process(job: Job) {
    console.log('Worker recebeu job:', job.name);

    if (job.name === 'send-welcome-email') {
      console.log('Enviando email para:', JSON.stringify(job.data.email));

      // simula tarefa pesada
      await new Promise((resolve) => setTimeout(resolve, 4000));

      console.log('Email enviado com sucesso!');
    }
  }
}
